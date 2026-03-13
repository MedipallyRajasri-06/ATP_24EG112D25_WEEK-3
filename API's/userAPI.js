import exp from 'express'
import {userModel} from  '../models/userModel.js'
import { hash, compare } from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { verifyToken } from '../middleWare/verifyToken.js'
const {sign}=jwt   //sign is the func user to perform action
export const userApp=exp.Router()

// DEFINE USER REST API Routes

      //user Login
    userApp.post("/auth",async(req,res)=>{
      //get a user crede obj from client
      const {email,password}=req.body;
      //verify email
      let user = await userModel.findOne({email})
      //if email not existed
      if(user===null){
        return res.status(400).json({message:"invalid email"})
      }
      //compare password
       let result = await compare(password,user.password)
       //if password not matched
       if(result===false)
       {
        return res.status(400).json({message:"invalid password"})
       }
      //if password is matched
         //create token (jsonWebtoken  -jwt --jaat)
         const signedToken = sign({email:user.email},process.env.SECRET_KEY,{expiresIn:"1h"})
        
         //store the token as httponly cookie
         res.cookie("token",signedToken,{httpOnly:true,sameSite:"lax",secure:false})
      //send token in res
         res.status(200).json({message:"login success",payload:user})
    })

    //create new user
    
    userApp.post("/users",async(req,res)=>{

     //get new user obj from req
         const newUser=req.body
         //hash the password
         const hashedPwd = await hash(newUser.password,10)
         //replace plain password with hashed password
         newUser.password=hashedPwd
        // console.log(req.body)
         //create new user document
         const newUserDocument = new userModel(newUser)
         //save
         const result=await newUserDocument.save()
         console.log("result:",result)
        // send res
         res.status(201).json({message:"user created "})

    })


    //read all users()
    userApp.get("/users",verifyToken,async(req,res)=>{
     //read all users from db
     let usersList=await userModel.find()
     //send res
     res.status(200).json({message:"users ",payload:usersList})
    })


  //read a user by objectid
   userApp.get("/user",verifyToken,async(req,res)=>{
  //read user email from req 
  const emailOfUser = req.user?.email
  //find user by id
  const userObj=await userModel.findOne({email:emailOfUser}).populate("cart.product")
  //if user not found
  if(!userObj)
   return res.status(404).json({message:"user not found"})  
  //send res
  res.status(200).json({message:"users",payload:userObj})
   })


   //update a user by id
    userApp.put("/users/:id",verifyToken,async(req,res)=>{
     const modifiedUser=req.body;
     const uId=req.params.id
     //find user by id and update
     const updateduser = await userModel.findByIdAndUpdate({uId},{$set:{ ...modifiedUser}},{new: true,runValidators:true})

     //send res
      res.status(200).json({message:"user modified",payload:updateduser})
   })


   //delete a user by id
    userApp.delete("/users/:id",verifyToken,async(req,res)=>{
     const uId=req.params.id
     //find usre by id and update
     const deleteduser = await userModel.findByIdAndDelete(uId)
     if(!deleteduser)
       return res.status(404).json({message:"user not found"})     
     
     //send res
      res.status(200).json({message:"user deleted",payload:deleteduser})
   })

   
  // add product to the cart
  userApp.put("/cart/product-id/:pid",verifyToken,async(req,res)=>{
        //get product id from url params
        let productId = req.params.pid
        //get current user details
        const emailOfUser = req.user?.email
        //add product to cart
        let result = await userModel.findOneAndUpdate({email:emailOfUser},{$push: { cart: { product:productId}}})
        //if user invalid
        if(!result){
          return res.status(404).json({ message:"user not found" })
        }
        res.status(200).json({message: "product added to cart"})
  })
