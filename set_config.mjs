import Database from "better-sqlite3";
const db = new Database("sqlite.db");
try {
    db.prepare("INSERT OR REPLACE INTO site_configs (key, value) VALUES (?, ?)").run("swimwear_access_code", "123456");
    console.log("Config set successfully.");
} catch (e) {
    console.error("Error setting config:", e.message);
}
db.close();
