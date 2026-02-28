import adminModel from "../models/usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import managerModel from "../models/manager.js";

const adminctl={
    async createUser(req,res){
        try {
            req.body.password=await bcrypt.hash(req.body.password,10);
            let data= await adminModel.create(req.body);
            res.json({message:"User Created Successfully!!",data});
        } catch (error) {
            res.json(error);            
        }
    },
    async getAllUser(req,res){
        try {
            let data=await adminModel.find({});
            res.json({data});
        } catch (error) {
            res.json(error);
        }
    },
    async login(req,res){
        try {
            const {email}=req.body;
            let user=await adminModel.findOne({email});
            if(!user){
                res.json({Message:"User Not Found"});
            }
            let isMatch=await bcrypt.compare(req.body.password,user.password);
            if(!isMatch){
                res.json({Message:"Password Not Match!"});
            }
            let payLoad={
                ID:user._id,
                Role:user.role
            };
            const token=jwt.sign(payLoad,"Key-Secret");
            res.cookie('Token',token);
            res.json({Message:"Login In Success!",Token:token});
        } catch (error) {
            res.json(error);
        }
    },
    logout(req,res){
        return res.clearCookie("Token").json({Message:"Logout Success !"});
    },
    async addmanager(req,res){
        try {
            let mana= await managerModel.create(req.body);
            res.json({Message:"Manager Created!",data:mana});
        } catch (error) {
            res.json(error);
        }
    },
    async editmanager(req,res){
        try {
            const {id}=req.params;
            req.body.updatedDate=new Date().toLocaleDateString();
            await managerModel.findByIdAndUpdate(id,req.body);
            res.json({Message:"User Updated Success"});
        } catch (error) {
            res.json(error);
        }
    },
    async getmanager(req,res){
        try {
            let manager= await managerModel.find({});
            res.json({data:manager});
        } catch (error) {
            res.json(error);
        }
    },
    async deletemanagerr(req,res){
        try {
            let {id}=req.params;
            await managerModel.findByIdAndDelete(id);
            res.json({Message:"Manager Delested Success!"});
        } catch (error) {
            res.json(error);
        }
    }
}

export default adminctl;