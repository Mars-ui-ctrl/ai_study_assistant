import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';


export const authMiddleware = async (req,res,next)=>{
    try {
        const token = req.cookies.accessToken;
        if(!token){
            return res.status(401).json({message:'Login first'});   
        }
        const verifyToken = jwt.verify(token,process.env.SECRET_KEY);
        const userId = verifyToken.id;
        const findingUser = await User.findById(userId);
        if(!findingUser){
            return res.status(401).json({message:'user not found'});
        }
        req.user=findingUser;
        next();

    } catch (error) {
        console.error(500).json({message:'server error at auth middleware'});
    }
};