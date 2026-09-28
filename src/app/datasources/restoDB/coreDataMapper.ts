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
}

export default CoreDatamapper;
