import { Router } from "express";
import * as adminService from "./admin.service.js";
const router = Router();

router.get("/test", adminService.test);

export default router;