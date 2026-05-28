import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { register } from "../models/user.Model";

export const registerController = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;
    try {
        const isExist = await getUserByEmail(email);
        if (isExist) {
            return res.status(400).json({ message: "Email already exit" });
        }
        const hashed_password = await bcrypt.hash(password, 10);
        const user = await register(name, email, hashed_password);
        return res.status(201).json({ message: "Registered Successfully", user });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
