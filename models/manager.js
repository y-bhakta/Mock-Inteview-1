import mongoose from "mongoose";

const managerSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    salary:{
        type:Number,
        required:true
    },
    designation:{
        type:String,
        required:true
    },
    createdDate:{
        type:Date,
        default:new Date().toLocaleDateString()
    },
    updatedDate:{
        type:Date,
        default:null
    }
});

const managerModel=mongoose.model("MangerTbl",managerSchema);

export default managerModel;