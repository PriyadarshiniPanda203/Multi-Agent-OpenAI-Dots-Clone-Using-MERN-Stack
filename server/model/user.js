import { types } from "mime-types";
import mongoose from "mongoose";

// created schema to store 
//     syntax=====> const schemaName = new mongoose.Schema({
//     fieldName: {
//         type: DataType,
//         required: true,
//         unique: true,
//         default: value
//     }
// });

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 200
    },
    passwordHash: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    }
}, { timestamps: true })

// created model  //syntax----> mongoose.model("ModelName", schemaName);
export const User = mongoose.model('User', userSchema);