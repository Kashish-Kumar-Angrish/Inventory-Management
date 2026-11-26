import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "Please enter your name"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [100, "Name must be at most 100 characters"],
        validate: {
            validator: (value) => typeof value === "string"
                && value.trim().length >= 2
                && !/[@#$%^&*]/.test(value)
                && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            message: "Please enter a valid name without @, #, $, %, ^, &, or *"
        }
    },
    email: {
        type: String,
        required: [true, "Please enter your email"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"]
    },
    password: {
        type: String,
        required: [true, "Please enter your password"]
    }

},{
    timestamps: true,
});

const userModel = mongoose.model("User", userSchema);
export default userModel;