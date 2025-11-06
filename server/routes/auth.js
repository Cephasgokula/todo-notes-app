const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const authMiddleware = require('../middleware/authMiddleware');

// api/auth/register
router.post('/register',async (req,res) => {
    try{
        const {username,email,password} = req.body;

        //checking if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message : "User already exists"});
        }

        const newUser = new User({username,email,password});
        await newUser.save();
        res.status(201).json({message : "User created successfully"});
    } catch(error){
        res.status(500).json({message : error.message});
    }
});

// api/auth/login
//Login the user
router.post('/login',async (req,res) => {
    try{
        const {email,password} = req.body;

        //checking user
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message : "User not found"});
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message : "Password is not matched"});
        }

        const token = jwt.sign({id: user._id},process.env.JWT_SECRET,{
            expiresIn : "1h",
        });
        res.json({token,user : {id : user._id,username : user.username,email : user.email}});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});


//get the user details (protected)
// api/auth/user

router.get('/user',authMiddleware, async (req,res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.json(user);
    } catch(error){
        res.status(500).json({message : error.message});
    }
});

module.exports = router
