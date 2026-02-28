import mongoose from "mongoose";
import { type } from "os";

const userSchema=mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    status:{
        type:String,
        default:"true"
    },
    createdDate:{
        type:Date,
        default:new Date().toLocaleDateString()
    },
    updatedDate:{
        type:Date,
        default:null
    },
    role:{
        type:String,
        enum:['Admin','Manager'],
        default:"Manager"
    }
});

const adminModel=mongoose.model('AdminTbl',userSchema);

export default adminModel;