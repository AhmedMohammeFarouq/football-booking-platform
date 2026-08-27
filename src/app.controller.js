import connectDB from "./config/database.js";
import userRouter from "./modules/users/user.controller.js";
import fieldRouter from "./modules/fields/field.controller.js";
import bookingRouter from "./modules/bookings/booking.controller.js";
import reviewRouter from "./modules/reviews/review.controller.js";

export const Bootstrap = async (app, express) => {
  app.use(express.json());
  await connectDB();


  app.use("/api/v1/users", userRouter);
  app.use("/api/v1/fields", fieldRouter);
  app.use("/api/v1/bookings", bookingRouter);
  app.use("/api/v1/reviews", reviewRouter);

  app.get('/*dummy', (req, res) => {
    res.json({ message: "NOT FOUND HANDLER" });
  })


}
