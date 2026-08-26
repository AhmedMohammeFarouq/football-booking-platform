import connectDB from "./config/database.js";


export const Bootstrap = async (app, express) => {
  app.use(express.json());
  await connectDB();


  app.get("/", (req, res) => {
    res.json({ message: "Football Booking Platform API is running" });
  });

  app.get('/*dummy', (req, res) => {
    res.json({ message: "NOT FOUND HANDLER" });
  })


}
