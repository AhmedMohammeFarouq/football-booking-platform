import {Router} from "express";

import * as reviewService from "./review.service.js";
const router = Router();

router.get("/test", reviewService.test);

export default router;