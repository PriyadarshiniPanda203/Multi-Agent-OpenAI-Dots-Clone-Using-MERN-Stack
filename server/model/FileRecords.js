import { types } from "mime-types";
import mongoose from "mongoose";

// create bot schema 
const fileRecordSchema = new mongoose.Schema({
     userId: { type: mongoose.Schema.Types.ObjectId,  ref: "User",  required: true,  index: true },
      taskId: { type: mongoose.Schema.Types.ObjectId,  ref: "Task", default:null,  index: true },

}, { timestamps: true });

//create bot model
export const FileRecord = mongoose.model('FileRecord' , fileRecordSchema)