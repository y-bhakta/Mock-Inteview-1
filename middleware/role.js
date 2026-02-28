import jwt from "jsonwebtoken";
import adminModel from "../models/usermodel.js";

const role= async(req,res,next)=>{
    try {
        const {Token}=req.cookies;
        console.log(Token);
        if(!Token){
            res.json({Message:"Token Not Found Pls Login First"});
        }
        let decode=jwt.verify(Token,"Key-Secret");
        let data = await adminModel.findOne({_id:decode.ID});        
        if(!data){
            res.json({Message:"User Not Found"});
        }
        if(data.role === "Manager"){
            res.json({Message:"You cannot Access This as You Are not a Admin,you are Manager!!"});
        }
        return next();
    } catch (error) {
        res.json({Message:"From Role Middleware!",Error:error});
    }
}
export default role;