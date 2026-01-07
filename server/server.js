import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express from "express";
import connectDb from "./src/config/db.js";
import paymentRoutes from "./src/routes/paymentRoute.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/payment", paymentRoutes);

app.get("/", (req, res) => {
    res.json({ message: "server is connected" });
});

const port = process.env.PORT || 5000;

const start = async () => {
    try {
        await connectDb();
        app.listen(port, () => {
            console.log(`Server started at http://localhost:${port}`);
        });
    } catch (error) {
        console.error("Failed to start server", error);
        process.exit(1);
    }
};

start();















