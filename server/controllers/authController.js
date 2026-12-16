import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import {User} from "../model/user.js"

// Register a new user and return an auth token
 export async function signup(req , res) {
    // destructure email ,name ,paswword from req.body 

    const { name, email , password}=req.body
    if(await User.exists({email})){
        return res.status(409).json({
            error:"An account with this email already exists."
        })
    }
    if(!password){
        return res.status(401).json({ error:"password is required " })
    }
    const passwordHash = await bcrypt.hash(password , 10)
    const user = await User.create({ name , email ,passwordHash  })
    // jwt.sign() is a method provided by the jsonwebtoken package.
    // It is used to generate a JWT token.
    //jwt.sign(payload, secretKey, options);
    const token =jwt.sign({userid :user._id} , process.env.JWT_SECRET , {expiresIn: "7d"})
    // after tpken generation send it AS an response to browser as an cokkies 
    res.cookie("token" , token , {
        httpOnly: true ,
        secure: process.env.NODE_ENV === "production",
        samesite:"lax" ,
        path:"/",
        maxAge: 7*24*60*1000
    })
     
    // give user details to frontend as res.json
    res.json({
        user:{id:user._id , name:user.name ,email:user.email ,createdAt:user.createdAt},
        token
    })
 }

//  verify user credentials and return the auth token 
export async function login(req , res) {
    const { email , password}=req.body
    const user = User.findone({email})

// in case the user is not available and password is not matching
    if(!user || !(await bcript.compare(password , user.passwordHash))){
        return res.status(401).json({
            error:"Invalid email or Password."
        })
    }

    // in case the user is available then return token 
    const token =jwt.sign({userid :user._id} , process.env.JWT_SECRET , {expiresIn: "7d"})
    // after tpken generation send it AS an response to browser as an cokkies 
    res.cookie("token" , token , {
        httpOnly: true ,
        secure: process.env.NODE_ENV === "production",
        samesite:"lax" ,
        path:"/",
        maxAge: 7*24*60*1000
    })
     
    // give user details to frontend as res.json
    res.json({
        user:{id:user._id , name:user.name ,email:user.email ,createdAt:user.createdAt},
        token
    }) 
    
 }

//  clear the auth cookies and log out the user
export async function logout(_req , res) {
    res.clearCookie("token" , {
        httpOnly: true ,
        secure: process.env.NODE_ENV === "production",
        samesite:"lax" ,
        path:"/",
    })
    res.json({ok:true})
 }

// Return the currently loggedin user's profile
export async function me(req , res) {
    const {_id: id , name , email , createdAt}= req.user ;
    res.json({user : {id ,name ,email ,createdAt}})
 }