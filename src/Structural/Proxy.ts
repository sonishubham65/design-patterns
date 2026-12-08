// Subject interface
interface Database {
  query(sql: string): string;
}

// Real object
class RealDatabase implements Database {
  constructor() {
    console.log("Establishing database connection...");
  }

  query(sql: string): string {
    console.log(`Executing query: ${sql}`);
    return "Database result";
  }
}

// Proxy
class DatabaseProxy implements Database {
  private database: RealDatabase | null = null;
  private userRole: string;
  constructor(userRole: string) {
    this.userRole = userRole;
  }

  query(sql: string): string {
    // Access control
    if (this.userRole !== "ADMIN") {
      throw new Error("Access denied");
    }

    // Lazy initialization
    if (!this.database) {
      this.database = new RealDatabase();
    }

    // Delegate to real object
    return this.database.query(sql);
  }
}

// Client
const database: Database = new DatabaseProxy("ADMIN");

console.log(database.query("SELECT * FROM users"));
console.log(database.query("SELECT * FROM products"));
