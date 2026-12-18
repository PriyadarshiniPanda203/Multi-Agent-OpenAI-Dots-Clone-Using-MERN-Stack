import { Router } from "express" 
import { createBot, deleteBot, getBot, listBots } from "../controllers/botController";

const botRouter = Router() 
botRouter.get("/" , listBots);
botRouter.post("/" , createBot);
botRouter.get("/:id" , getBot);
botRouter.delete("/:id" , deleteBot);

export default botRouter