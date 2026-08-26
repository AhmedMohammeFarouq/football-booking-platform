import {Router} from "express";
import * as userService from "./user.service.js";
const router = Router();

router.get("/test", userService.test);

export default router;