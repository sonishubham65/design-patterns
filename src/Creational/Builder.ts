interface IConfig {
  host: string;
  port: number;
  ssl: boolean;
  cors: boolean;
  timeout: number;
  retries: number;
}

class Server {
  host: string;
  port: number;
  ssl: boolean;
  cors: boolean;
  timeout: number;
  retries: number;

  constructor(config: IConfig) {
    this.host = config.host;
    this.port = config.port;
    this.ssl = config.ssl;
    this.cors = config.cors;
    this.timeout = config.timeout;
    this.retries = config.retries;
  }

  start(): void {
    console.log(
      `Server started at ${
        this.ssl ? "https" : "http"
      }://${this.host}:${this.port}`,
    );

    console.log("CORS enabled:", this.cors);
    console.log("Timeout:", this.timeout);
    console.log("Retries:", this.retries);
  }
}

class ServerBuilder {
  private config: IConfig = {
    host: "localhost",
    port: 3000,
    ssl: false,
    cors: false,
    timeout: 5000,
    retries: 3,
  };

  setHost(host: string): this {
    this.config.host = host;
    return this;
  }

  setPort(port: number): this {
    this.config.port = port;
    return this;
  }

  enableSSL(): this {
    this.config.ssl = true;
    return this;
  }

  enableCORS(): this {
    this.config.cors = true;
    return this;
  }

  setTimeout(timeout: number): this {
    this.config.timeout = timeout;
    return this;
  }

  setRetries(retries: number): this {
    this.config.retries = retries;
    return this;
  }

  build(): Server {
    if (!this.config.host) {
      throw new Error("Host is required");
    }

    if (this.config.port < 1 || this.config.port > 65535) {
      throw new Error("Invalid port number");
    }

    if (this.config.timeout <= 0) {
      throw new Error("Timeout must be greater than zero");
    }

    if (this.config.retries < 0) {
      throw new Error("Retries cannot be negative");
    }

    return new Server({ ...this.config });
  }
}

// Usage

const server = new ServerBuilder()
  .setHost("api.example.com")
  .setPort(443)
  .enableSSL()
  .enableCORS()
  .setTimeout(10000)
  .setRetries(5)
  .build();

server.start();

console.log(server);
