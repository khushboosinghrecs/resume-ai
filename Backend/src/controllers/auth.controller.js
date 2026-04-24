const userModel = require('../models/user.model');
const blacklistModel = require('../models/blacklist.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access public
 */
async function registerUserController(req, res){
    const {username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json(
            {message: "Please provide username, email and password"}
        )
    }

    const isUserAlreadyExist = await userModel.findOne({$or:[{email}, {username}]});

    if(isUserAlreadyExist){
        /*if user already exists with the same email or username, then return an error response*/
        return res.status(400).json(
            {message: "User already exists with the same email or username"}
        )
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await userModel.create({
        username, 
        email,
        password: hash});

    const token = jwt.sign(
        {id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: '1d'}
    );

    res.cookie('token', token)
    res.status(201).json({message: "User registered successfully",
        user:{
        id: user._id,
        username: user.username,
        email: user.email
    }})
}


/**
 @name loginUserController
 @description login a user, expects email and password in the request body
 @access public

*/
async function loginUserController(req, res){
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({message: "Please provide email and password"})
    }

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({message: "Invalid email or password"})
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({message: "Invalid email or password"})
    }

    const token = jwt.sign(
        {id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: '1d'}
    );

    res.cookie('token', token)
    res.status(200).json({message: "User logged in successfully",
        user:{
        id: user._id,
        username: user.username,
        email: user.email
    }})
}


/**
 * @name logOutUserController
 * @description logout a user by clearing the token cookie and adding the token to blacklist
 * @access public
 */
async function logOutUserController(req, res){
    const token = req.cookies.token;
    if(!token){
        return res.status(400).json({message: "User is not logged in"})
    }
    if(token){
        await blacklistModel.create({token});
    }
        res.clearCookie('token');
        return res.status(200).json({message: "User logged out successfully"})
    
}

/**
    * @name getMeController
    *  @description get the details of the currently logged-in user, expects a valid token in the request cookies
    * @access private
 */
async function getMeController(req, res){
    const user = await userModel.findById(req.user.id);

    res.status(200).json(
    {message: "User details fetched successfully",
    user:{
        id: user._id,
        username: user.username,
        email: user.email   
    }})
}
module.exports = {
    registerUserController,
    loginUserController,
     logOutUserController,
     getMeController
}