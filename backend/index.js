import express from "express"  ;
import dotenv from "dotenv";
import connectDB from "./config/database.js";//.js isiliye lgaya hai kyuki import k rhe hai
import userRoute from "./routes/userRoutes.js";
import messageRoute from "./routes/messageRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config({});

const app=express();

const PORT=process.env.PORT || 5000;
//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));                       
app.use(cookieParser());
app.use(cors({
      origin: "http://localhost:5173",
  credentials: true,
}))

//routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message",messageRoute);

app.listen(PORT,()=>{
    connectDB();
    console.log(`Server listening at port : ${PORT}`);
});                      