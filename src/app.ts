import express from "express";
import userRoutes from "@routes/user.routes";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

const corsOptions = {
    origin: ['http://localhost:5174', 'http://localhost:5173'],
    credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());  

app.use("/api", userRoutes);

export default app;
