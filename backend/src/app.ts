import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./config/database";
import authRoutes from "./routes/authRoutes";
import { errorHandler } from "./middleware/errorHandler";
import transactionRoutes from "./routes/transactionRoutes";
import profileRoutes from "./routes/profileRoutes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bienvenue sur l'API Spendio");
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/transactions", transactionRoutes);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;

db.getConnection()
  .then((conn) => {
    conn.release();
    console.log("✅ Connexion MySQL réussie");
  })
  .catch((err) => console.error("❌ Erreur MySQL :", err));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Serveur lancé sur http://0.0.0.0:${PORT}`);
  console.log(`📱 Accessible à: http://192.168.1.11:${PORT}`);
});

