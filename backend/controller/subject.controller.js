import Subject from "../models/subject.model.js";


export const createSubject = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: "subject name is required" });
        }
        const subject = new Subject({
            user: req.user._id,
            name
        })
        await subject.save();
        return res.status(201).json({ message: "subject created successfully", subject });
    } catch (error) {
        return res.status(500).json({ message: "failed to create subject" });
    }
}

export const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({ user: req.user._id });
        return res.status(200).json({ message: "subjects fetched successfully", subjects });
    } catch (error) {
        return res.status(500).json({ message: "failed to fetch subjects" });
    }
}

export const updateSubject = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: "subject name is required" });
        }
        const subject = await Subject.findById(id);
        if (!subject) {
            return res.status(404).json({ message: "subject not found" });
        }
        if (subject.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "you are not authorized to update this subject" });
        }
        subject.name = name;
        await subject.save();
        return res.status(200).json({ message: "subject updated successfully", subject });

    } catch (error) {
        console.error("Failed to update subject:", error);

        return res.status(500).json({
            message: "Failed to update subject"
        });
    }
}

export const deleteSubject = async (req,res) =>{
    try {
        const {id} = req.params;
        const subject = await Subject.findById(id);
        if(!subject){
            return res.status(404).json({ message: "subject not found" });
        }
        if(subject.user.toString() !== req.user._id.toString()){
            return res.status(403).json({ message: "you are not authorized to delete this subject" });
        }
        await subject.deleteOne();
        return res.status(200).json({ message: "subject deleted successfully" });
    } catch (error) {
        console.error("Failed to delete subject:", error);
        return res.status(500).json({ message: "Failed to delete subject" });
    }
}