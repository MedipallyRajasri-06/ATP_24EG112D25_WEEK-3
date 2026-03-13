 import {Schema,model,Types} from 'mongoose'

 //create cart schema {product,count}
 const cartSchema=new Schema({
  product :{
    type :Types.ObjectId,
    ref:"product" // name of the product model
  },
  count:{
    type:Number,
    default:1
  }
 })

//create user schema
const userSchema = new Schema({
    //structure of user resource
      username:{
        type:String,
        required:[true,"username is required"],
        minLength:[4,"Min length of username is 4 chars"],
        maxLength:[20,"username size exceed 20 chars"],
      },
      password:{
        type:String,
        required:[true,"password required"],
      },
      email:{
        type:String,
        required:[true,"email required"],
        unique:[true,"email already existed"]
      },
      age:{
        type:Number //if we required is not written then it is optional field
      },
      cart:[cartSchema] //accept elements with cartSchema properties only

},{
  versionKey:false,
  timestamps:true,
},
)


//generate userModel
export const userModel=model("user",userSchema)