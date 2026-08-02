import express from "express";
import { createSubject, deleteSubject, getSubjects, updateSubject} from '../controller/subject.controller.js';
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/', authMiddleware, createSubject);
router.get('/', authMiddleware, getSubjects);
router.put('/:id', authMiddleware, updateSubject);
router.delete('/:id', authMiddleware, deleteSubject);



export default router;

