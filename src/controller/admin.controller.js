import adminSchema from "../schema/admin.schema.js";
import asyncHandler from "../utils/async-handler.js"
import { ApiError } from "../utils/custom-error.js";
import { successRes } from "../utils/success-response.js";

class AdminController {
    create = asyncHandler(async (req, res) => { 
        const {username, email} = req.body;
        const existsUsername = await adminSchema.findOne({ username })
        const existsEmail = await adminSchema.findOne({ email })
        if (existsUsername || existsEmail){
            throw new ApiError(409, 'Admin already exists')
        } 
        const newAdmin = await adminSchema.create(req.body)
        return successRes(res, newAdmin, 201);
    })

    findAll = asyncHandler(async (req, res) => {
        const admins = await adminSchema.find()
        return successRes(res, admins, 200);
    })

    findOne = asyncHandler(async (req, res) => {
        const {id} = req.params;
        const admin = await adminSchema.findById(id);
        if(!admin) throw new ApiError(404, 'Admin not found');
        return successRes(res, admin, 200);
    })

    update = asyncHandler(async (req, res) => {
        const { id } = req.params;
        const updatedAdmin = await adminSchema.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedAdmin) throw new ApiError(404, "Admin not found");
        return successRes(res, updatedAdmin, 200);
    });
    
    remove = asyncHandler(async (req, res) => {
        const { id } = req.params;
        const deleted = await adminSchema.findByIdAndDelete(id)
        if (!deleted) throw new ApiError(404, 'Admin not found');
        return successRes(res, deleted, 200);
    })
}


export default new AdminController()