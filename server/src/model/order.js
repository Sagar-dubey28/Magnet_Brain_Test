import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    email:{
        type:String,
        required : true,
    },
    items:{
        type:Array,
        required : true,
    },
    totalAmount:{
        type:Number,
        required : true ,
    },
    paymentStatus:{
        type:String,
    },
    stripeSessionId:{
        type:String
    }
}, {timestamps:true});

export default mongoose.model("order", orderSchema);