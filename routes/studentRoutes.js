import express from "express";

import {
    addStudent,
    getStudents,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/addStudent", addStudent);

router.get("/students", getStudents);

router.put("/updateStudent/:id", updateStudent);

router.delete("/deleteStudent/:id", deleteStudent);

export default router;