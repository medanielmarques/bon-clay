import { createServer } from "net";

const server = createServer((socket) => {
  socket.setEncoding("utf-8");
  socket.write("+Welcome to Mini Kafka\r\n");

  socket.on("data", () => {});
});

server.listen(9092);
