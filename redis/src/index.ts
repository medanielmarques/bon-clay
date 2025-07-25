import { createServer } from "net";

// In-memory storage
const store = new Map<string, string>();

const server = createServer((socket) => {
  socket.setEncoding("utf-8");
  socket.write("+Welcome to miniRedis\r\n");

  socket.on("data", (data) => {
    const parts = data.toString().trim().split(/\s+/);
    const command = parts[0]?.toUpperCase();
    const key = parts[1];
    const value = parts[2];

    console.log(store);

    switch (command) {
      case "PING":
        socket.write("+PONG\r\n");
        break;

      case "SET":
        if (!key || !value) {
          socket.write("-ERR wrong number of arguments for SET\r\n");
        } else {
          store.set(key, value);
          socket.write("+OK\r\n");
        }
        break;

      case "GET":
        if (!key) {
          socket.write("-ERR wrong number of arguments for GET\r\n");
        } else if (!store.has(key)) {
          socket.write("$-1\r\n"); // Redis-style "null"
        } else {
          const val = store.get(key)!;
          socket.write(`$${val.length}\r\n${val}\r\n`);
        }
        break;

      case "DEL":
        if (!key) {
          socket.write("-ERR wrong number of arguments for DEL\r\n");
        } else {
          const removed = store.delete(key) ? 1 : 0;
          socket.write(`:${removed}\r\n`);
        }
        break;

      default:
        socket.write(`-ERR unknown command '${command}'\r\n`);
    }
  });

  socket.on("end", () => {
    console.log("Client disconnected");
  });
});

server.listen(6379, () => {
  console.log("🧠 miniRedis is running on port 6379");
});
