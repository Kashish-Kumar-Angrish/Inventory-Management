import userModel from "../models/userModel.js";
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'

const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (typeof name !== 'string' || typeof email !== 'string' || !password) {
            return res.status(400).json({
                status: false,
                message: "all fields are required"
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (normalizedName.length < 2 || normalizedName.length > 100) {
            return res.status(400).json({
                status: false,
                message: "Please enter a valid name (2 to 100 characters)"
            });
        }

        if (/[@#$%^&*]/.test(normalizedName) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedName)) {
            return res.status(400).json({
                status: false,
                message: "Please enter a valid name without @, #, $, %, ^, &, or *"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                status: false,
                message: "Please enter a valid email address"
            });
        }

        if (typeof password !== 'string') {
            return res.status(400).json({
                status: false,
                message: "Password must be a string"
            });
        }

        if (password.toLowerCase() === normalizedEmail) {
            return res.status(400).json({
                status: false,
                message: "Password must be different from your email address"
            });
        }

        if (!/[A-Z]/.test(password)) {
            return res.status(400).json({
                status: false,
                message: "Password must include at least one uppercase letter"
            });
        }

        if (!/[^A-Za-z0-9]/.test(password)) {
            return res.status(400).json({
                status: false,
                message: "Password must include at least one special character"
            });
        }

        const existingUser = await userModel.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({
                status: false,
                message: "User already exists"
            })
        }

        const hashedPassword = await bcryptjs.hash(password, 10);
        const user = await userModel.create({
            name: normalizedName,
            email: normalizedEmail,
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
        if (err?.code === 11000 && (err.keyPattern?.email || err.keyValue?.email)) {
            return res.status(409).json({
                status: false,
                message: "An account with this email already exists"
            });
        }

        console.error(err);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

const loginUser = async (req, res) => {

    const { email, password } = req.body;

    try {
        if (typeof email !== 'string' || !password) {
            return res.status(400).json({
                status: false,
                message: "all fields are required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                status: false,
                message: "Please enter a valid email address"
            });
        }

        if (typeof password !== 'string') {
            return res.status(400).json({
                status: false,
                message: "Password must be a string"
            });
        }

        const userAlreadyExists = await userModel.findOne({email: normalizedEmail});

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