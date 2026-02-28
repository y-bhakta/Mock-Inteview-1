import express from "express";
import dotenv from "./configs/dotenv.js";
import admin from "./routes/admin.js";
import db from "./configs/db.js";
import cookieParser from "cookie-parser";


const app=express();
const port=dotenv.PORT||3200;

app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));
app.use(cookieParser());

app.use('/admin',admin);

app.listen(port,(err)=>{
    if(err){
        console.log(err);        
    }else{
        console.log('Server starts at http://localhost:'+port);        
    }
})