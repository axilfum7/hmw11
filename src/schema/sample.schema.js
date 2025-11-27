import mongoose from "mongoose";

const sampleSchema = new mongoose.Schema({
    message:{
        type:String,
        minlength: 3,
        maxlength: 200
    },
    selected:{
        type:Boolean,
        default: true
    }
})

export default mongoose.model("Sample",sampleSchema)