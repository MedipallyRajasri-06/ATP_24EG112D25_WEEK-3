import exp from 'express'
import {connect} from 'mongoose'
import {config} from 'dotenv'
import { userApp} from "./API's/userAPI.js"
import { productApp}from "./API's/productAPI.js" 
import cookieParser from "cookie-parser"
const app=exp()
//app body parser
app.use(exp.json())
//to accesss token
app.use(cookieParser())
//forward req to userapp if path starts with /userApi
app.use("/user-api",userApp)
app.use("/product-api",productApp)

//start server
//app.listen(4000,()=>console.log("server on port 4000.."))
 config()
//connect to DB server
async function connectDB(){
    try{
        await connect(process.env.DB_URL)
        console.log("DB connection success")
        //start server
        app.listen(process.env.PORT,()=>console.log("server on port 4000.."))
    }
    catch(err){
   console.log("err in DB connection :",err)
    }
}
connectDB();

//error handling middleware
app.use((err,req,res,next)=>{
    console.log(err.name)
    if(err.name === "ValidationError"){
        return res.status(400).json({message:"error occured",error:err.message })
    }
    if(err.name === "CastError"){
        return res.status(400).json({message:"error occured",error:err.message })
    }
    if(err.name ==="MongooseError"){
        return res.status(400).json({message:"error occured",error:err.message })
    }
    //server side error
   res.status(500).json({message:"error occured",error:err})
})
//error =>{name,message,callstack}