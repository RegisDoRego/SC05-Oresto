import { DatabaseClient, DBConfig } from "../../types/";

abstract class CoreDatamapper<T> {
  protected abstract tableName: string;
  protected client: DatabaseClient;

  constructor(options: DBConfig) {
    if (!options.client) {
      throw new Error("client is required");
    }
    this.client = options.client;
  }

  async findAll(): Promise<T[]> {
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}"`,
    };
    const result = await this.client.query(preparedQuery);
    return result.rows;
  }

  async findByPk(id: number): Promise<T | null> {
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" WHERE id = $1`,
      values: [id],
    };
    const result = await this.client.query(preparedQuery);
    return result.rows[0] || null;
  }

  async create(data: object): Promise<T | null> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    keys.forEach((key, index) => {
      if (key === "geopos") {
        values[index] = `(${values[index].x},${values[index].y})`;
      }
    });
    const placeholders = keys.map((_, index) => `$${index + 1}`);
    const preparedQuery = {
      text: `INSERT INTO "${this.tableName}" (${keys}) VALUES (${placeholders}) RETURNING *`,
      values,
    };
    const result = await this.client.query(preparedQuery);
    console.log(result.rows[0]);
    return result.rows[0] || null;
  }

  async update(id: number, data: object): Promise<T | null> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    keys.forEach((key, index) => {
      if (key === "geopos") {
        values[index] = `(${values[index].x},${values[index].y})`;
      }
    });
    const placeholders = keys.map((_, index) => `$${index + 1}`);
    const preparedQuery = {
      text: `UPDATE "${this.tableName}" (${keys}) VALUES (${placeholders}) WHERE id = $1 RETURNING *`,
      values
    };
    const result = await this.client.query(preparedQuery);
    console.log(result.rows[0]);
    return result.rows[0] || null;
  }

  async delete(id: number) {
    const preparedQuery = {
      text: `DELETE FROM "${this.tableName}" WHERE id = $1`,
      values: [id],
    };
  }
}

export default CoreDatamapper;
