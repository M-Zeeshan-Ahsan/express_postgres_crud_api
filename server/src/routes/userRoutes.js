import express from "express";
import {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} from "../controller/userController.js";
import validate from "../middleware/validate.js";
import userSchema from "../validation/userValidation.js";

const router = express.Router();

// Define your user routes here
router.get("/user", getAllUsers);
router.post("/user", validate(userSchema), createUser);
router.get("/user/:id", getUserById);
router.put("/user/:id", validate(userSchema), updateUser);
router.delete("/user/:id", deleteUser);

export default router;
