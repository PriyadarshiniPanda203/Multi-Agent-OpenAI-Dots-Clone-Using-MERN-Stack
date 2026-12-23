
import { Bot } from "..model/Bot.js" ;
import{ChatSession} from "../model/ChatSession.js" ;

// List All bot belonging to current User 
export async function listBots(req , res){
    res.json({bots: await Bot.find({userId: req.user._id}).sort({createdAt: -1 }) .lean()})

}

//get a single bot by Id for the current User 
export async function getBot(req , res){
    res.json({bots: await Bot.findOne ({userId: req.user._id}).sort({createdAt: -1 }) .lean()})
    if(!bot) return res.status(404).json({error:"Bot not found."});
    res.json({bot});    
}
// Create a new bot with the given settings 
export async function createBot(req , res){
     //destructure userid and rest parameter to hold all rest things 
    const {userId , ...body} = req.body //After destructuring:- userId = "123"- body = { name, description, instructions }
     const bot = await Bot.create({userId:req.user._id , body});
      res.json({bot})
} 


// Delete a bot and its chat history 
export async function deleteBot(req , res){
    await ChatSession.deleteMany({botId:req.params.id , userId:req.user._id})
    
     const deleted = await Bot.findOne({_id:req.params.id , userId:req.user._id});
      if(!deleted) return res.status(404).json({err:"Bot Not found "})
        
    res.json({ok:true});
} 


