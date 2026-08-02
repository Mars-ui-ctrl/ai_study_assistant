import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';


export const register = async (req, res) => {
    try {

        const { username, password, email } = req.body;
        if (!username || !password || !email) {
            return res.status(400).json({ message: "all fields are required" });
        }
        if(password.length > 16 || password.length < 6){
            return res.status(400).json({message:"password length must be between 6 to 16 characters"});
        }
        const existingUser = await User.findOne({
            $or: [
                { email },
                { username }
            ]
        });

        if (existingUser) {
            return res.status(409).json({ message: "user already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username,
            email,
            password:hashedPassword
        });
        await newUser.save();
        return res.status(201).json({ message: "you have been registered" });
    } catch (error) {
        console.error("server failed at auth controller resgister", error);
        return res.status(500).json({ message: "failed to register user" });
    }
};

export const login = async(req, res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"email and password field is required"});
        }
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(401).json({message:"User is not registered"});
        }
        const passwordChecking = await bcrypt.compare(password, existingUser.password);

        if(!passwordChecking){
            return res.status(401).json({message:"Invaild credentials"});
        }
        const token = existingUser.generateAuthToken();

        res.cookie("accessToken",token, {
            httpOnly: true,
            secure:false,
            sameSite:"lax",
            maxAge: 7*24*60*60*1000
        });
        return res.status(200).json({message:"login access granted", user:{
           id:existingUser._id,
           email:existingUser.email,
           username:existingUser.username

        }});

    } catch (error) {
        console.error("server failed at auth controller login", error);
        return res.status(500).json({ message: "failed to login" });
    }
};
export const me = async(req,res)=>{
    try {
        return res.status(200).json({
            message:'successs',
            user:req.user,

        });
    } catch (error) {
        return res.status(500).json({message:'error at me controller',error});
    }
};
export const logout = async(req,res)=>{
    try {
        res.clearCookie('accessToken');
        return res.status(200).json({message:'user has been logged out'});
    } catch (error) {
        return res.status(500).json({message:'failed to log out'});
    }
}
