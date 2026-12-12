import mongoose from "mongoose";

export const connectDB = async ()=>{
    
    const mongodbUri= process.env.MONGODB_URI;
            if(!mongodbUri){
                console.error("MONGODBURI IS NOT DEFINED IN ENVIORNMENTAL VARIABLE")
                process.exit(1);
            }
            try {
                mongoose.connection.on('connected' , ()=>{
                    console.log("MongoDB Connected");
                })

                await mongoose.connect(mongodbUri)

            } catch (error) {
                console.error("Failed to connect MongoDB" ,error ?.message || error)
                process.exit(1);
            }
}