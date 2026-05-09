import Database from "better-sqlite3";
import path from "path";

const dbPath = "sqlite.db";
try {
    const db = new Database(dbPath);
    console.log("Database opened successfully.");
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
    console.log("Tables:", tables);

    const usersTable = tables.find(t => t.name === 'users');
    if (usersTable) {
        const columns = db.prepare("PRAGMA table_info(users)").all();
        console.log("Users table columns:", columns);
        const allUsers = db.prepare("SELECT id, username, role FROM users").all();
        console.log("All users:", allUsers);
    } else {
        console.log("Users table NOT FOUND.");
    }
    db.close();
} catch (error) {
    console.error("Error checking database:", error);
}
