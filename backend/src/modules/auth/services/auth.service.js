const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/user.model');
const CreatorProfile = require('../../creator/models/creatorProfile.model');
const BrandProfile = require('../../brand/models/brandProfile.model');

/**
 * Handle user and corresponding profile registration inside a database transaction.
 *
 * @param {object} registerData - Validated payload from request validation middleware.
 * @returns {Promise<object>} Safe user document without password.
 */
const register = async (registerData) => {
  const {
    fullName,
    email,
    password,
    role,
    profileImage,
    // Creator specific
    bio,
    niche,
    followers,
    engagementRate,
    portfolio,
    // Brand specific
    companyName,
    industry,
    aboutBrand,
    companyLogo,
    website,
    // Common profile fields
    location,
    socialLinks
  } = registerData;

  // 1. Check if email already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const error = new Error('Email address is already registered');
    error.statusCode = 409;
    error.code = 'EMAIL_ALREADY_EXISTS';
    throw error;
  }

  // 2. Hash password securely
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // 3. Start a Mongoose session for atomicity (transactions)
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 4. Create User document
    const [newUser] = await User.create(
      [
        {
          fullName,
          email,
          password: hashedPassword,
          role,
          profileImage: profileImage || null,
          isVerified: false,
          isActive: true
        }
      ],
      { session }
    );

    // 5. Create Profile document based on User's role
    if (role === 'creator') {
      await CreatorProfile.create(
        [
          {
            userId: newUser._id,
            bio: bio || '',
            niche: niche || [],
            followers: followers || 0,
            engagementRate: engagementRate || 0.0,
            portfolio: portfolio || [],
            location: location || {},
            socialLinks: {
              instagram: socialLinks?.instagram || null,
              youtube: socialLinks?.youtube || null,
              tiktok: socialLinks?.tiktok || null,
              twitter: socialLinks?.twitter || null,
              facebook: socialLinks?.facebook || null
            }
          }
        ],
        { session }
      );
    } else if (role === 'brand') {
      await BrandProfile.create(
        [
          {
            userId: newUser._id,
            companyName,
            industry: industry || '',
            aboutBrand: aboutBrand || '',
            companyLogo: companyLogo || null,
            website: website || null,
            location: location || {},
            socialLinks: {
              instagram: socialLinks?.instagram || null,
              linkedin: socialLinks?.linkedin || null,
              twitter: socialLinks?.twitter || null,
              facebook: socialLinks?.facebook || null
            }
          }
        ],
        { session }
      );
    }

    // 6. Commit the transaction
    await session.commitTransaction();
    session.endSession();

    // 7. Retrieve the user representation without the password field
    const safeUser = newUser.toObject();
    delete safeUser.password;

    return safeUser;
  } catch (error) {
    // Abort transaction in case of any failures
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

module.exports = {
  register
};
