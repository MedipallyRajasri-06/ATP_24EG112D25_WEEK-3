 import {Schema,model} from 'mongoose'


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
      }
},{
  versionKey:false,
  timestamps:true,
},
)


//generate userModel
export const userModel=model("user",userSchema)