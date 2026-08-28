import connectDB from "./config/database.js";
import userRouter from "./modules/users/user.controller.js";
import fieldRouter from "./modules/fields/field.controller.js";
import bookingRouter from "./modules/bookings/booking.routes.js";

import userRouter from "./modules/users/user.routes.js";
import fieldRouter from "./modules/fields/field.routes.js";
import bookingRouter from "./modules/bookings/booking.controller.js";

import reviewRouter from "./modules/reviews/review.controller.js";
import authRouter from "./modules/auth/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

import upload from "./middlewares/upload.middleware.js";
import uploadToCloudinary from "./utils/uploadToCloudinary.js";


export const Bootstrap = async (app, express) => {
  app.use(express.json());
  await connectDB();

  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/users", userRouter);
  app.use("/api/v1/fields", fieldRouter);
  app.use("/api/v1/bookings", bookingRouter);
  app.use("/api/v1/reviews", reviewRouter);

  app.get('/*dummy', (req, res) => {
    res.json({ message: "NOT FOUND HANDLER" });
  })


  app.use(errorMiddleware);

}
