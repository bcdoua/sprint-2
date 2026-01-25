"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const database_1 = __importDefault(require("./config/database"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const errorHandler_1 = require("./middleware/errorHandler");
const transactionRoutes_1 = __importDefault(require("./routes/transactionRoutes"));
const profileRoutes_1 = __importDefault(require("./routes/profileRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.send("Bienvenue sur l'API Spendio");
});
app.use("/api/auth", authRoutes_1.default);
app.use("/api/profile", profileRoutes_1.default);
app.use("/api/transactions", transactionRoutes_1.default);
app.use(errorHandler_1.errorHandler);
const PORT = Number(process.env.PORT) || 5000;
database_1.default.getConnection()
    .then((conn) => {
    conn.release();
    console.log("✅ Connexion MySQL réussie");
})
    .catch((err) => console.error("❌ Erreur MySQL :", err));
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Serveur lancé sur http://0.0.0.0:${PORT}`);
    console.log(`📱 Accessible à: http://192.168.1.102:${PORT}`);
});
