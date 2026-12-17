import express from "express";
import cors from "cors";
import { router } from "./modules";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/health", (req, res) => res.json({ status: "ok" }))
app.use("/api", router);

app.listen(3000, () => {
    console.log("Server listening on port 3000");
})
