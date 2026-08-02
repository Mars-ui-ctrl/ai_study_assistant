import Subject from "../models/subject.model.js";


export const createSubject = async (req,res) =>{
    try {
        const {name} = req.body;
        if(!name){
            return res.status(400).json({message:"subject name is required"});
        }
        const subject = new Subject({
            user:req.user._id,
            name
        })
        await subject.save();
        return res.status(201).json({message:"subject created successfully", subject});
    } catch (error) {
        return res.status(500).json({message:"failed to create subject"});
    }
}

export const getSubjects = async (req,res) =>{
    try {
        const subjects = await Subject.find({user:req.user._id});
        return res.status(200).json({message:"subjects fetched successfully", subjects});
    } catch (error) {
        return res.status(500).json({message:"failed to fetch subjects"});
    }
}