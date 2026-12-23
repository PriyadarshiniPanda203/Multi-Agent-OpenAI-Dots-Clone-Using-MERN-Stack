import express from "express" ;
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config" ;
import { errorHandler } from "./data/assets.js";
import { connectDB } from "./config/db.js";
import dns from "node:dns";
import authRouter from "./routes/authroutes.js";
import botRouter from "./routes/botRoutes.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
// express server created using express()
const app = express();

//In Express.js, app.use() is used to register middleware functions.
app.use(cors({origin:process.env.CLIENT_URL ,credentials:true}))
app.use(cookieParser());
app.use(express.json());

// crete routes  
app.get("/" , (_req,res)=>res.send("server is Live  ")) 
//add the authrouter in this main file server.js
app.use("/api/auth" , authRouter) 

// add the botRoutes in this main file server.js 
app.use("/api/bots" , botRouter )

app.use(errorHandler)
 await connectDB()

// to start our backend server first we need our port 
 const port = process.env.PORT || 3000 ;
//  run server 
app.listen(port , ()=>{
    console.log(`server is running at http://localhost:${port}`);  
})
