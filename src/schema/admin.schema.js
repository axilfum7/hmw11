import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['superadmin','admin'],
        default:'admin',
        required:true
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{
    versionKey:false,
    timestamps:true
})

export default mongoose.model('Admin',adminSchema)