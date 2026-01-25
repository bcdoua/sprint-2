import express from "express";
import { register, login, changeUserPassword, updateProfile } from "../controllers/authController";
import { verifyToken } from "../middleware/auth";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.post("/change-password", verifyToken, changeUserPassword);
router.put("/profile", verifyToken, updateProfile);

router.get("/ping", (req, res) => {
  res.send("pong");
});


export default router;


