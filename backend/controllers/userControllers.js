import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


//REGISTER
export const register = async (req, res) => {
    try {
        const { fullName, username, password, confirmPassword, gender } = req.body;

        if (!fullName || !username || !password || !confirmPassword || !gender) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        const user = await User.findOne({ username });

        if (user) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const maleProfilePhoto =
            "https://www.loremfaces.net/96/id/2.jpg";
        const femaleProfilePhoto =
            "https://www.loremfaces.net/96/id/1.jpg";

        await User.create({
            fullName,
            username,
            password: hashedPassword,
            profilePhoto:
                gender === "male"
                    ? maleProfilePhoto
                    : femaleProfilePhoto,
            gender
        });

        return res.status(201).json({
            message: "Account created successfully",
            success:true
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


//LOGIN 
export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if ( !username || !password ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({ username});

        if (!user) {
            return res.status(400).json({
                message: "Invalid username or password",
                success:false
            });
        }
 
        const isPasswordMatch= await bcrypt.compare(password,user.password);
    if(!isPasswordMatch){
         return res.status(400).json({
                message: "Invalid username or password",
                success:false
            });
    }
 const tokenData={userId:user._id};
const token=jwt.sign(tokenData,
        process.env.JWT_SECRET_KEY,
        {expiresIn:"1d"}
      ) ;
return res
.status(200)
.cookie("token",token,{maxAge:1*24*60*60*1000,httpOnly:true,sameSite:"strict"})
.json({      
    success:true,
    message:"Login successful",             //1 day
    _id:user._id,
    username:user.username,
    fullName:user.fullName,
    profilePhoto:user.profilePhoto
})                      
        } catch (error) {                           
        console.log(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

//LOGOUT
export const logout = async (req, res) => {
    try{
return res
.status(200)
.cookie("token","",{maxAge:0})
.json({
    message:"YOU ARE LOGGED OUT "
});
    }
    catch(error){
        console.log(error);
    }
}


//ye function return krega kitne other user hai
export const getOtherUsers= async(req,res)=>{
try{
const loggedInUserId=req.id;
const otherUsers=await User.find({_id:{$ne:loggedInUserId}}).select("-passowrd");//database se sb aayega bs password nhi aayega
                                     //ne mtlb not equal
return res.status(200).json(otherUsers);

                                    }                             
catch(error){
    console.log(error);
}
}