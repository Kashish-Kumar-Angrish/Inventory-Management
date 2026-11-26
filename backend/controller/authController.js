import userModel from "../models/userModel.js";
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'

const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(401).json({
                status: false,
                message: "all fields are required"
            });
        }

        if (typeof password !== 'string') {
            return res.status(400).json({
                status: false,
                message: "Password must be a string"
            });
        }

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                status: false,
                message: "User already exists"
            })
        }

        const hashedPassword = await bcryptjs.hash(password, 10);
        const user = await userModel.create({
            name,
            email,
            password: hashedPassword
        })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '5d' });
        user.password = undefined;

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                token
            }
        })

    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

const loginUser = async (req, res) => {

    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({
                status: false,
                message: "all fields are required"
            })
        }

        if (typeof password !== 'string') {
            return res.status(400).json({
                status: false,
                message: "Password must be a string"
            });
        }

        const userAlreadyExists = await userModel.findOne({email});

        if(!userAlreadyExists){
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        const isMatch = await bcryptjs.compare(password, userAlreadyExists.password);
        if(!isMatch){
            return res.status(400).json({
                status: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign({id: userAlreadyExists._id}, process.env.JWT_SECRET, {expiresIn: "5d"});

        res.status(200).json({
            status: true,
            message: "User Logged in successfully",
            data: {
                id: userAlreadyExists._id,
                name: userAlreadyExists.name,
                email: userAlreadyExists.email,
                token
            },
        })

    }
    catch (err) {
        res.status(500).json({
            status: "Fail",
            message: `Internal server error ${err.message}`
        })
    }

}

export { registerUser, loginUser };