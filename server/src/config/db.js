import mongoose from  "mongoose";
const connectDb = async ()=>{
   try {
      const conn = await mongoose.connect(process.env.MONGO_URI);
      console.log("Mongodb is connected ");
   } catch (error) {
        console.log("error in cnnecting db", error);
        process.exit(1);
        
   }
    
};
export default connectDb;