const User=require("../models/user");
const validate=require("../utils/validator");
const bcrypt=require("bcrypt");
const jwt=require('jsonwebtoken')
const redisClient=require('../config/redis');
const Submission=require('../models/submission');


const register=async (req,res)=>{
    try{
        // Validate the data
        validate(req.body);

        const {firstName,emailId,password}=req.body;

        // convert it to Hash code using BCRYPT
        req.body.password=await bcrypt.hash(password,10);
        req.body.role='user';  // this route is only for user if it try to register using admin it will be as user

        // If email already exist
        // const exist=User.exists({emailId})  But it will check it bydefault

        const user=await User.create(req.body);

        const token=jwt.sign({_id:user._id,emailId:emailId,role:'user'},process.env.JWT_KEY,{expiresIn:60*60});

        const reply={
            firstName:user.firstName,
            emailId:user.emailId,
            _id:user._id,
            role:user.role
        }

        res.cookie('token',token,{maxAge:60*60*1000});
        res.status(201).json({
            user:reply,
            message:"Registered Successfully"
        })
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}


const login=async (req,res)=>{
    try{
        const {emailId,password}=req.body;

        if(!emailId)
            throw new Error("Invalid Credentials");
        if(!password)
            throw new Error("Invalid Credentials")

        const user=await User.findOne({emailId});

        const match=await bcrypt.compare(password,user.password);

        if(!match)
            throw new Error("Invalid Credentials");

        const reply={
            firstName:user.firstName,
            emailId:user.emailId,
            _id:user._id,
            role:user.role
        }

        const token=jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn:60*60});
        res.cookie('token',token,{maxAge:60*60*1000})
        res.status(200).json({
            user:reply,
            message:"Loggin Successfully"
        });
    }
    catch(err){
        res.status(401).send("Error : "+err)
    }
}

const logout=async (req,res)=>{
    try{
        // Validate the token   if token is valid/exist  did in the calling in userAuth
        const {token}=req.cookies;

        const payload=jwt.decode(token);

        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt('token:${token}',payload.exp);
        // Token add kar dunga Redis ke blocklist 
        // Cookies ko clear kar denge

        res.cookie("token",null,{expires:new Date(Date.now())});
        res.send("Loggout Successfully");
    }
    catch(err){
        res.status(503).send("Error: "+err);
    }
}


const adminRegister=async(req,res)=>{
     try{
        // Validate the data
        // we can also use this if we don't have to create adminMiddleware
        // if(req.result.role!='admin')
        //     throw new Error("Invalid Credentials");

        
        validate(req.body);

        const {firstName,emailId,password}=req.body;

        // convert it to Hash code using BCRYPT
        req.body.password=await bcrypt.hash(password,10);
        // req.body.role='admin';  // this route is only for admin

        // If email already exist
        // const exist=User.exists({emailId})  But it will check it bydefault

        const user=await User.create(req.body);
        // user can register as a user or as an admin both
        const token=jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn:60*60});

        res.cookie('token',token,{maxAge:60*60*1000});
        res.status(201).send("User Registered Successfully");
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}

const deleteProfile=async (req,res)=>{

    try{
        const userId=req.result._id;
        // delete from userSchema
        await User.findByIdAndDelete(userId);
        // Delete from submission
        await Submission.deleteMany({userId});
        //    OR
        /*
        userSchema.post('findOneAndDelete',async function(userinfo){
            if(userinfo){
                await mongoose.model('submission').deleteMany({userId:userinfo._id});
            }
        })
            */
        res.status(200).send("Deleted Successfully");
    }
    catch(err){
        res.status(500).send("Server Error: "+err);
    }
}

module.exports={register,login,logout,adminRegister,deleteProfile};