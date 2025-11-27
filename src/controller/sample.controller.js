import sampleSchema from "../schema/sample.schema";
import asyncHandler from "../utils/async-handler";
import { ApiError } from "../utils/custom-error";

class SampleController {
    create=asyncHandler(async(req,res) => {
        const {message, selected} =req.body;
        const existMessage = await sampleSchema.findOne({ message })
        const existSelect = await sampleSchema.findOne({selected})
        if (existMessage || existSelect){
            trow new ApiError
        }

    })
}