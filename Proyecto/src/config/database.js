import pg from "pg";

let instance;

export const pool = {
  query(...args) {
    if (!instance) {
      if (!process.env.DATABASE_URL?.trim()) {
        throw new Error("Missing required environment variable: DATABASE_URL");
      }
      instance = new pg.Pool({
        connectionString: process.env.DATABASE_URL,
        max: 2,
        idleTimeoutMillis: 5000,
        connectionTimeoutMillis: 10000,
      });
    }
    return instance.query(...args);
  },
};
