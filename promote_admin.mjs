import Database from "better-sqlite3";
const db = new Database("sqlite.db");
try {
    const result = db.prepare("UPDATE users SET role = ? WHERE username LIKE ?").run("admin", "testuser%");
    console.log(`Updated ${result.changes} users to admin.`);
} catch (e) {
    console.error("Error updating users:", e.message);
}
db.close();
