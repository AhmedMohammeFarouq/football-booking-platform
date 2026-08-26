import {Router} from "express";
import * as bookingService from "./booking.service.js";
const router = Router();

router.get("/test", bookingService.test);

export default router;