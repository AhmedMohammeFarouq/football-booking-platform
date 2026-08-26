import { Router } from "express";
import * as fieldService from "./field.service.js";
const router = Router();

router.get("/test", fieldService.test);

export default router;