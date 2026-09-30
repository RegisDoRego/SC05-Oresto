import { DatabaseClient, DBConfig, Pagination } from "../../types/";
import DataLoader from "dataloader";

abstract class CoreDatamapper<T> {
  protected abstract tableName: string;
  protected abstract defaultOrderBy: string;
  protected client: DatabaseClient;
  protected defaultLimit = 10;
  protected limitMax = 50;
  private findByPKLoader: DataLoader<number, T | null, number>;

  constructor(options: DBConfig) {
    if (!options.client) {
      throw new Error("client is required");
    }
    this.client = options.client;
    this.findByPKLoader = new DataLoader(this.batchFindByPK.bind(this));
  }

  private async batchFindByPK(keys: readonly number[]): Promise<(T | null)[]> {
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" WHERE id = ANY($1)`,
      values: [keys],
    };
    const results = await this.client.query(preparedQuery);
    return keys.map(key => results.rows.find(row => row.id === key) ?? null);
  }

  async findAll(pagination: Pagination): Promise<T[]> {
    const { limit, offset, orderBy, direction } =
      this.preparePaginationParams(pagination);
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}"
             ORDER BY "${orderBy}" ${direction}
             LIMIT $1 OFFSET $2`,
      values: [limit, offset],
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
    const placeholders = keys.map((_, index) => `$${index + 1}`).join(",");
    const preparedQuery = {
      text: `INSERT INTO "${this.tableName}" (${keys}) VALUES (${placeholders}) RETURNING *`,
      values,
    };
    const result = await this.client.query(preparedQuery);
    return result.rows[0] || null;
  }

  async update(id: number, data: object): Promise<T> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    keys.forEach((key, index) => {
      if (key === "geopos") {
        values[index] = `(${values[index].x},${values[index].y})`;
      }
    });
    const setClause = keys
      .map((key, index) => `"${key}"=$${index + 1}`)
      .join(", ");
    const preparedQuery = {
      text: `UPDATE ${this.tableName} SET ${setClause} WHERE id=$${
        keys.length + 1
      } RETURNING *`,
      values: [...values, id],
    };
    const result = await this.client.query(preparedQuery);
    return result.rows[0];
  }

  async delete(id: number): Promise<boolean> {
    const preparedQuery = {
      text: `DELETE FROM ${this.tableName} WHERE id = $1`,
      values: [id],
    };
    const result = await this.client.query(preparedQuery);
    return !!result.rowCount;
  }

  preparePaginationParams(pagination?: Partial<Pagination>): Pagination {
    const {
      limit = this.defaultLimit,
      offset = 0,
      orderBy,
      direction,
    } = pagination || {};
    return {
      limit: Math.min(limit, this.limitMax),
      offset: Math.max(offset, 0),
      orderBy: orderBy || this.defaultOrderBy,
      direction: direction?.toUpperCase() === "DESC" ? "DESC" : "ASC",
    };
  }
}

export default CoreDatamapper;
