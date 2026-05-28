import { response } from "express";
import { register } from "../models/user.Model";

export registerController = async(req,res)=>{
    const {name,email,password,confirmPassword}= req.body
    try{
        

    } catch(error) {
        return res.status(500).json({message: "Internal Server Error"})
        
    }

}