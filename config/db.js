import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://nasrinaktar:nasrinaktar123@cluster0.ttbbpzy.mongodb.net/food-del').then(()=>console.log("DB Connected"));
   
}

