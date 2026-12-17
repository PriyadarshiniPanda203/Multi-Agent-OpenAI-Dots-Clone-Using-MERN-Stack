import { types } from "mime-types";
import mongoose from "mongoose";


const toolCallActivitySchema = new mongoose.Schema({
    toolName: { type: String, required: true },
    summary: { type: String, default: "", maxlength: 1000 },
},
    { _id: false })



const chatMessageSchema = new mongoose.Schema({
    role: { type: String, required: true },
    content: { type: String, required: true },
    toolCalls: { type: [], default: [] },
    generatedFiles: {
        type: [{
            fileId: { type: mongoose.Schema.Types.ObjectId, ref: "FileRecords" },
            name: String,
            size: Number
        }],
        default: []
    }, timestamps: { type: Date, default: Date.now }
}, { _id: true })




// create bot schema 
const chatSessionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    botId: { type: mongoose.Schema.Types.ObjectId, ref: "Bot", default: null },
    messages: { type: [chatMessageSchema], default: [] }
}, { timestamps: true });

chatSessionSchema.index({ userId: 1,botId:1 , createdAt: -1 })

//create bot model
export const ChatSession = mongoose.model('ChatSession', chatSessionSchema)