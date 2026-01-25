"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = __importDefault(require("../config/database"));
const registerUser = async (userData) => {
    const { name, email, password, role } = userData;
    if (!name || !email || !password) {
        throw new Error("Tous les champs sont obligatoires");
    }
    const connection = await database_1.default.getConnection();
    try {
        const [existing] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);
        if (existing.length > 0) {
            throw new Error("Email déjà utilisé");
        }
        const hashedPassword = bcryptjs_1.default.hashSync(password, 10);
        await connection.query("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [name, email, hashedPassword, role || "user"]);
        return { message: "Utilisateur créé avec succès" };
    }
    finally {
        connection.release();
    }
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const connection = await database_1.default.getConnection();
    try {
        const [result] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);
        if (result.length === 0) {
            throw new Error("Utilisateur non trouvé");
        }
        const user = result[0];
        const isValid = bcryptjs_1.default.compareSync(password, user.password);
        if (!isValid) {
            throw new Error("Mot de passe incorrect");
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
        return { token, user: { id: user.id, name: user.name, role: user.role } };
    }
    finally {
        connection.release();
    }
};
exports.loginUser = loginUser;
