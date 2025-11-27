import { Router } from "express";
import adminController from "../controller/admin.controller.js";

const router=Router();

router
    .post('/',adminController.create)
    .get("/", adminController.findAll)
    .get("/:id", adminController.findOne)
    .put("/:id", adminController.update)
    .delete("/:id", adminController.remove)

export default router;