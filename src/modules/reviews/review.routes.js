import { Router } from "express";

const router = Router();

router.get("/test", (req, res) => {
    res.json({ message: "Review API is running" });
});

export default router;