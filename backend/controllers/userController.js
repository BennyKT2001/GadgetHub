import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";

// @desc    Auth user and get token
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if(user && (await user.matchPassword(password))) {

        generateToken(res, user._id);

        // res.send('User logged in successfully');

        res.status(200).json({
            message: "User logged in successfully",
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
        });
    } else {
        res.status(401);
        throw new Error("Invalid email or password");
    }

});

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  // res.send("Register user route");
  const { name, email, password } = req.body; //! Get user details from request body, which is sent by client on registration form

  //! Check if user already exists: 
  const userExists = await User.findOne({ email});

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }
    //! If user does not exist, then create new user:
    const user = await User.create({
      name,
      email,
      password,
    });

    //! If user is created successfully, send response with user details and token:
    if(user) {
      generateToken(res, user._id);
      res.status(201).json({
        message: 'User registered successfully',
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      }).message = "User registered successfully";
    } else {
      res.status(400); //! Bad request, user data is invalid...
      throw new Error('Invalid user data');
    }
});



// @desc    Logout user & clear cookie
// @route   POST /api/users/logout
// @access  Private
const logoutUser = asyncHandler(async (req, res) => {
  // res.send("Logout user route");
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Logged out successfully' });
  
});

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  // res.send("Get user profile route");
  //! Get user details from database using the user ID stored in req.user by the protect middleware:
  const user = await User.findById(req.user._id);

  //! If user found, send user details as response:
  if (user) {
    generateToken(res, user._id); // Refresh token on profile fetch

    res.status(200).json({
      message: 'User profile fetched successfully',
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});
  

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  // res.send("Update user profile route");
  const user = await User.findById(req.user._id);

  //! If user found, update user details:
  if(user) {
    user.name = req.body.name || user.name; //? This means if req.body.name exists, use it; otherwise, keep existing user.name
    user.email = req.body.email || user.email;

    if(req.body.password) {
      user.password = req.body.password; //? This means if req.body.password exists, use it; otherwise, keep existing user.password.
    }

    const updatedUser = await user.save();
    generateToken(res, updatedUser._id); // Refresh token on profile update

    res.status(200).json({
      message: 'User profile updated successfully',
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
    });

  } else {
    res.status(404);
    throw new Error('User not found');
  };

});


// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const pageSize = 2;
  const page = Number(req.query.pageNumber) || 1;

  const keyword = req.query.keyword
      ? {
          name: {
              $regex: req.query.keyword,
              $options: 'i',
          }
      } : {};

  const count = await User.countDocuments({ ...keyword });

  const users = await User.find({ ...keyword })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

  res.status(200).json({ users, page, pages: Math.ceil(count / pageSize) });
  // const users = await User.find({});
  // res.status(200).json(users);
});


// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});


// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    if (user.isAdmin) {
      res.status(400);
      throw new Error('Admin user cannot be deleted');
    }
    await user.deleteOne({_id: req.params.id});
    res.status(200).json({ message: 'User deleted successfully' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});


// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.isAdmin = Boolean(req.body.isAdmin);

    const updatedUser = await user.save();
    res.status(200).json({
      message: 'User updated successfully',
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }

});


export {
    authUser,
    registerUser,
    logoutUser,
    getUserProfile,
    updateUserProfile,
    getUsers,
    getUserById,
    deleteUser,
    updateUser
};



// const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//         expiresIn: "30d",
//       });

//       res.cookie('jwt', token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV !== 'development',
//         sameSite: 'strict',
//         maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
//       });