import {Router} from "express" ;
import { login, logout, me, signup } from "../controllers/authController";
import { requireAuth } from "../middleware/auth";
// Create Router object
// We use this object to define authentication APIs.

const authRouter = Router();

// Create signup API
authRouter.post("/signup" , signup)
// Create login API
authRouter.post("/login" , login)
// Create logput API
// Allow logout to clear invalid authentication cookies 
authRouter.post("/logout", logout) //here require auth is passed to check whether id is present or not 

// Create get api for getting the user profile 
authRouter.get("/me" , requireAuth , me)

export default authRouter ;