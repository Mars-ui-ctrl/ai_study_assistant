import mongoose from "mongoose";
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: [3, 'Username must be at least 3 characters long'],
        maxLength: [16, 'Username must be less than 16 characters long'],
        match: [
            /^[a-zA-Z0-9_.-]+$/,
            'Username can only contain letters, numbers, underscores, hyphens, and periods',
        ],
    },
    password: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please fill a valid email address'
        ],
        lowercase: true,
    },

}, { timestamps: true });

userSchema.methods.generateAuthToken = function () {
    return jwt.sign(
        {id:this._id},
        process.env.SECRET_KEY,
        {expiresIn: '7d'}
    )
}

const User = mongoose.model('User', userSchema);
export default User;