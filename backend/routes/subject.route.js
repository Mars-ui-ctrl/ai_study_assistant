import express from "express";
import { createSubject, getSubjects} from '../controller/subject.controller.js';
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/', authMiddleware, createSubject);
router.get('/', authMiddleware, getSubjects);



export default router;

