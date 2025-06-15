import { createServer } from "node:net";
import fs from "node:fs";

type Command = "PUBLISH" | "SUBSCRIBE" | "ACK";
type AVAILABLE_TOPICS = "users.v1" | "orders.v1";

const server = createServer((socket) => {
  socket.setEncoding("utf-8");
  socket.write("+Welcome to Mini Kafka\r\n");

  socket.on("data", (data: string) => {
    const [cmd, ...args] = data.trim().split(" ") as [Command, ...string[]];

    // PUBLISH topic.v1 message
    // cmd = "PUBLISH"
    // args = ["topic.v1", "message"]

    switch (cmd) {
      case "PUBLISH":
        const [topic, msg] = args as [AVAILABLE_TOPICS, string];

        fs.appendFileSync(`kafka/logs/${topic}.txt`, `${msg} \n`);

        break;

      case "SUBSCRIBE":
        console.log(cmd);
        break;

      case "ACK":
        break;
    }

    console.log({ cmd, args });
  });
});

server.listen(9092);
