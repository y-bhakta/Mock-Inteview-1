import { Router } from "express";
import adminctl from "../controllers/adminCtl.js";
import userAuth from "../middleware/userAuth.js";
import role from "../middleware/role.js";

const admin=Router();

admin.post('/login',adminctl.login);
admin.get('/logout',adminctl.logout);

admin.use(userAuth);
admin.post('/',role,adminctl.createUser);
admin.get('/allUser',role,adminctl.getAllUser);
admin.get('/getManager',role,adminctl.getmanager);
admin.post('/addManager',role,adminctl.addmanager);
admin.post('/editManager/:id',role,adminctl.editmanager);
admin.delete('/deleteManager/:id',role,adminctl.deletemanagerr);

export default admin;