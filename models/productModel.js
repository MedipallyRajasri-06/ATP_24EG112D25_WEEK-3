
import {Schema,model} from "mongoose"
//create product schema
const productSchema = new Schema({
   
/*Product document structure
        a.productId (required)
        b.productName(required)
        c.price(required, min price 10000 and max price 50000)
        d.brand(required)*/
        productId:{
            type:Number,
            required:[true,"product id is required"],
        },
        productName:{
            type:String,
            required:[true,"product name is required"],
        },
        price:{
            type:Number,
            required:[true,"price required"],
            min:[10000,"minimum price is 10000"],
            max:[50000,"price is exceed 50000"],
        },
        brand:{
            type:String,
            required:[true,"brand is required"],
        }
},{
    versionKey:false,
    timestamps:true,
}, 
)

//generate product model
export const productModel = model("product",productSchema)