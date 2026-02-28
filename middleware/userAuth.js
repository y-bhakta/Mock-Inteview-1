import jwt from "jsonwebtoken";
import adminModel from "../models/usermodel.js";

const userAuth=async(req,res,next)=>{
    try {
        const {Token}=req.cookies;
        if(!Token){
            res.json({Message:"Token Not Found Pls Login First"});
        }
        let decode=jwt.verify(Token,"Key-Secret");
        let data = await adminModel.findOne({id:decode.ID});
        res.locals.User=data;
        return next();
    } catch (error) {
        console.log({Message:"From Middleware",error});        
    }
}

export default userAuth;