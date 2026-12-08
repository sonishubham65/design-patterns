type QueryResult = {
  rows: unknown[];
  rowCount: number;
};

type Connection = {
  id: number;
  query: (sql: string, params?: unknown[]) => Promise<QueryResult>;
};

class DatabaseConnectionPool {
  private static connectionPool: Connection[] = [];
  private static inUse = new Set<Connection>();
  private static initialized = false;

  // Initialize the connection pool
  static initialize(poolSize = 3): typeof DatabaseConnectionPool {
    if (this.initialized) {
      return this;
    }

    if (poolSize <= 0 || !Number.isInteger(poolSize)) {
      throw new Error("Pool size must be a positive integer");
    }

    for (let i = 1; i <= poolSize; i++) {
      const connection = postgresConnect(i);

      this.connectionPool.push(connection);
    }

    this.initialized = true;

    console.log(`Connection pool initialized with ${poolSize} connections`);

    return this;
  }

  // Acquire a connection from the pool
  static getConnection(): Connection {
    if (!this.initialized) {
      throw new Error("Connection pool is not initialized");
    }

    const connection = this.connectionPool.pop();

    if (!connection) {
      throw new Error("Connection pool exhausted");
    }

    this.inUse.add(connection);

    console.log(`Connection ${connection.id} acquired`);

    return connection;
  }

  // Release a connection back to the pool
  static releaseConnection(connection: Connection): void {
    if (!this.inUse.has(connection)) {
      throw new Error("Invalid connection or connection already released");
    }

    this.inUse.delete(connection);

    this.connectionPool.push(connection);

    console.log(`Connection ${connection.id} released`);
  }

  // Automatically acquire and release a connection
  static async withConnection<T>(
    callback: (connection: Connection) => Promise<T>,
  ): Promise<T> {
    const connection = this.getConnection();

    try {
      return await callback(connection);
    } finally {
      this.releaseConnection(connection);
    }
  }
}

// Simulated PostgreSQL connection
function postgresConnect(id: number): Connection {
  console.log(`Connecting to PostgreSQL: ${id}`);

  return {
    id,

    async query(sql: string, params: unknown[] = []): Promise<QueryResult> {
      console.log(`Connection ${id} executing: ${sql}`, params);

      return {
        rows: [],
        rowCount: 0,
      };
    },
  };
}

// Initialize pool with 3 connections
DatabaseConnectionPool.initialize(3);

// Example 1: Automatic connection management
async function exampleAutomaticUsage() {
  const result = await DatabaseConnectionPool.withConnection(
    async (connection) => {
      return connection.query("SELECT * FROM users WHERE id = $1", [1]);
    },
  );

  console.log(result.rows);
}

// Example 2: Manual connection management
async function exampleManualUsage() {
  const connection = DatabaseConnectionPool.getConnection();

  try {
    const result = await connection.query("SELECT * FROM users");

    console.log(result.rows);
  } finally {
    DatabaseConnectionPool.releaseConnection(connection);
  }
}

// Example 3: Pool exhaustion
function examplePoolExhaustion() {
  const conn1 = DatabaseConnectionPool.getConnection();
  const conn2 = DatabaseConnectionPool.getConnection();
  const conn3 = DatabaseConnectionPool.getConnection();

  try {
    // Throws: Connection pool exhausted
    DatabaseConnectionPool.getConnection();
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  } finally {
    DatabaseConnectionPool.releaseConnection(conn1);
    DatabaseConnectionPool.releaseConnection(conn2);
    DatabaseConnectionPool.releaseConnection(conn3);
  }
}

// Run examples
async function main() {
  await exampleAutomaticUsage();
  await exampleManualUsage();
  examplePoolExhaustion();
}

main().catch(console.error);
