import exp from 'express'
import { productModel } from '../models/productModel.js'
import { verifyToken } from '../middleWare/verifyToken.js'
export const productApp=exp.Router()

/* REST API with below operations
        a. Create product
        b. Read all products
        c. Read a product by productId
        d. Update a product by productId
        e. Delete a product by productId*/
  //create product      
productApp.post("/products",verifyToken,async(req,res)=>{
     const newProduct=req.body
     const newProductDocument = new productModel(newProduct)
     const result = await newProductDocument.save()
     console.log("result:",result)
     res.status(201).json({message:"product created"})
})
  
//read all products
productApp.get("/products",verifyToken,async(req,res)=>{
   //read all users fron DB
let productList= await productModel.find()
  //send res
  res.status(200).json({message:"products",payload:productList})

})


//read a product by productId
productApp.get("/products/:id",verifyToken,async(req,res)=>{
        //read product id from req params
        const Id = Number(req.params.id)
        //find product by id
        const prodId = await productModel.findOne({productId:Id})
        //if product not found
        if(!prodId)
       return res.status(404).json({message:"product not found"})
        //send res
        res.status(200).json({message:"product",payload:prodId})
})
 

//update a product by productId
productApp.put("/products/:id",verifyToken,async(req,res)=>{
        const ModifiedProduct=req.body
        //read a product id from req params
        const Id = Number(req.params.id)
        //find a product by id 
       // const prodId= await productModel.findOne({productId:Id})
        //if their is no matched product id
        //if(!prodId)
       // return  res.status(404).json({message:"product not found"})
       //update product
        const updatedProduct= await productModel.findOneAndUpdate({productId:Id},{$set:{...ModifiedProduct}},{new:true,runValidators:true})
        if(!updatedProduct)
        return  res.status(404).json({message:"product not found"})
        res.status(200).json({message:"product modified",payload:updatedProduct})
})


//delete a product by productId
productApp.delete("/products/:id",verifyToken,async(req,res)=>{
        //read the product id
        const Id=Number(req.params.id)
        //find the product id and delete
        const deletedProduct = await productModel.findOneAndDelete({productId:Id})
        if(!deletedProduct)
        return res.status(404).json({message:"product not found"})
        res.status(200).json({message:"product deleted",payload:deletedProduct})
})