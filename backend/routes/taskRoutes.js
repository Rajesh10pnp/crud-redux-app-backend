import express from "express";
import {
    getTasks,
    getTask,     // ✅ Single task ke liye bhi add karo
    createTask,
    updateTask, 
    deleteTask,
} from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ All routes protected with JWT
router.route("/")
    .get(protect, getTasks)      // GET /api/tasks - all tasks
    .post(protect, createTask);  // POST /api/tasks - create task

router.route("/:id")
    .get(protect, getTask)      // GET /api/tasks/:id - single task
    .put(protect, updateTask)   // PUT /api/tasks/:id - update task  
    .delete(protect, deleteTask); // DELETE /api/tasks/:id - delete task

export default router;