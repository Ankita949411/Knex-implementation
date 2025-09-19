import express from "express";
import userRoutes from "./routes/userRoutes";

const app = express();
const PORT = 3008;

app.use(express.json());
app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
