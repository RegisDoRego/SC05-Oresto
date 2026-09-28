import debug from "debug";
import { Pool } from "pg";

const logger = debug("app:restodb");
const pool = new Pool();

let queryCount = 0;

(async function () {
  try {
    await pool.connect();
    logger("📚 Connected to database");
  } catch (err) {
    logger("❌ Error connecting to database:", err);
  }
})();

export default {
  originalClient: pool,
  async query(query: { text: string; values: unknown[] }) {
    queryCount += 1;
    logger(`Request n° ${queryCount}`);
    return this.originalClient.query(query);
  },
};
