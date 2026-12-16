import { types } from "mime-types";
import mongoose from "mongoose";
// create bot schema 

const botSchema = new mongoose.Schema({
    //userId: - This is the field where we store the ID of the user who created the bot.
    //  type: ObjectId → Defines what type of value userId stores.
    // ref: "User" → Tells Mongoose which model that ID belongs to.
    userId: { type: mongoose.Schema.Types.ObjectId,  ref: "User",  required: true,  index: true },
    name:{type:String ,required:true ,trim:true ,maxlength:100 },
    description:{type:String ,default:"",trim:true ,maxlength:500  },
    avtar:{type:String ,default:"./character_1.png" } ,
    instructions: { type: String , default: "", maxlength: 6000},
    enabledTools: {
    webSearch: { type: Boolean, default: true },
    browserAutomation: { type: Boolean, default: false },
    apiRequests: { type: Boolean, default: false },
    reportGeneration: { type: Boolean, default: true },
    imageGeneration: { type: Boolean, default: false }
}
}, { timestamps: true });
botSchema.index({ userId: 1, createdAt: -1 });

//create bot model
export const Bot = mongoose.model('Bot' , botSchema)