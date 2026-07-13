import express from "express";
import jobRoutes from "./routes/jobRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app=express();
app.use(express.json());

app.get("/", (req, res) =>{
  res.send("Job-Flow is running successfully");

});

app.use("/jobs", jobRoutes);
app.use(errorHandler);
export default app;

