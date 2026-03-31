import user from "../data/db.js";
import generateId from "../utils/generateid.js";
import bcrypt from "bcrypt";

export function register(req, res){
    console.log("Cheking request body", req.body);
    const {username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({message: "Username email and password are required"});
    }



    const passwordHash = bcrypt.hash(password, 10);
    const user = {
        id: generateId(user),
        username,
        email,
        password: passwordHash
    };

    console.log(`User info ${username}, ${email}, ${password}`);
}

export function login(){

}