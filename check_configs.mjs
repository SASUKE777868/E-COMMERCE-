import Database from "better-sqlite3";
const db = new Database("sqlite.db");
try {
    console.log("Site Configs:", db.prepare("SELECT * FROM site_configs").all());
} catch (e) {
    console.error("Error reading site_configs:", e.message);
}
db.close();
