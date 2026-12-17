import { types } from "mime-types";
import mongoose from "mongoose";
const executionLogSchema = new mongoose.Schema({
    timestamps:{type:Date ,default:Date.now},
    type:{type:String , required:true},
    toolName:{type:String , default:""},
    message:{type:String ,required:true ,maxlength:1000 },
    details:{type:String ,default:"" ,maxlength:4000 },
} ,
{_id: false });

const browserActivitySchema = new mongoose.Schema({
    timestamps:{type:Date ,default:Date.now},
    action:{type:String , required:true},
    url:{type:String , default:""},
} ,
{_id: false });

const fileRefSchema = new mongoose.Schema({
    fileId:{type:mongoose.Schema.Types.ObjectId, ref: "FileRecords" , required:true},
     name:{type:String , required:true},
    format:{type:String , default:""},
    size:{type:Number , default:0} ,
} ,
{_id: false });




// create bot schema 
const taskSchema= new mongoose.Schema({
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
      botId: { type: mongoose.Schema.Types.ObjectId, ref: "Bot", default: null },
      title:{type:String ,required:true, trim:true ,maxlength:200},
      description:{type:String ,required:true, trim:true ,maxlength:8000},
      status :{type:String , default:"pending"},
      executionLogs:{type:[executionLogSchema] , default:[]} ,
      browserActivity:{type:[browserActivitySchema] ,default:[]},
      finalResult:{type:String , default:""},
      generatedFiles:{type:[fileRefSchema], default:[]},
      error:{type:String ,default:""},
      startedAt:{type:Date , default:null},
      completedAt:{type:Date , default:null},
      durationMs:{type:Number ,default:null}

      
}, { timestamps: true });

taskSchema.index({userId:1 ,createdAt:-1}) //Find a user's tasks and show newest tasks first.
taskSchema.index({ userId: 1,Status:1, createdAt: -1 });  //Find a user's tasks with a particular status, such as pending, and show newest first.
taskSchema.index({ userId: 1, updatedAt: -1 });   //Find a user's recently updated tasks.
taskSchema.index({ userId: 1, botId:1 });   //Find tasks belonging to a particular user and chatbot.
//create bot model
export const Task = mongoose.model('Task', taskSchema)