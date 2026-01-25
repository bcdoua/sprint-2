"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTransaction = exports.updateTransaction = exports.getTransactions = exports.createTransaction = void 0;
const database_1 = __importDefault(require("../config/database"));
const createTransaction = async (req, res) => {
    try {
        const { user_id, category_id, type, amount, date, description } = req.body;
        if (!user_id || !category_id || !type || !amount || !date)
            return res.status(400).json({ message: "Champs obligatoires manquants" });
        const query = `
      INSERT INTO transactions (user_id, category_id, type, amount, date, description)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
        const connection = await database_1.default.getConnection();
        await connection.query(query, [user_id, category_id, type, amount, date, description]);
        connection.release();
        res.status(201).json({ message: "Transaction ajoutée" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.createTransaction = createTransaction;
const getTransactions = async (req, res) => {
    try {
        const { userId, type, startDate, endDate } = req.query;
        let query = `
      SELECT t.*, c.name AS category_name
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = ?
    `;
        const params = [userId];
        if (type) {
            query += " AND t.type = ?";
            params.push(type);
        }
        if (startDate && endDate) {
            query += " AND t.date BETWEEN ? AND ?";
            params.push(startDate, endDate);
        }
        query += " ORDER BY t.date DESC";
        const connection = await database_1.default.getConnection();
        const [results] = await connection.query(query, params);
        connection.release();
        res.json(results);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.getTransactions = getTransactions;
const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { category_id, type, amount, date, description } = req.body;
        const query = `
      UPDATE transactions 
      SET category_id=?, type=?, amount=?, date=?, description=? 
      WHERE id=?
    `;
        const connection = await database_1.default.getConnection();
        await connection.query(query, [category_id, type, amount, date, description, id]);
        connection.release();
        res.json({ message: "Transaction modifiée" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.updateTransaction = updateTransaction;
const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await database_1.default.getConnection();
        await connection.query("DELETE FROM transactions WHERE id = ?", [id]);
        connection.release();
        res.json({ message: "Transaction supprimée" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.deleteTransaction = deleteTransaction;
