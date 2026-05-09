import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { users } from "./shared/schema.js"; // Needs to be JS or handled by loader

const scryptAsync = promisify(scrypt);

async function hashPassword(password) {
    const salt = randomBytes(16).toString("hex");
    const buf = (await scryptAsync(password, salt, 64));
    return `${buf.toString("hex")}.${salt}`;
}

async function test() {
    const sqlite = new Database("sqlite.db");
    const db = drizzle(sqlite);

    console.log("Hashing password...");
    const hp = await hashPassword("testpass");
    console.log("Hashed:", hp);

    console.log("Inserting user...");
    try {
        const result = await db.insert(users).values({
            username: "testuser" + Date.now(),
            password: hp,
            role: "user"
        }).returning();
        console.log("Result:", result);
    } catch (e) {
        console.error("Insert failed:", e);
    }
    sqlite.close();
}

test();
