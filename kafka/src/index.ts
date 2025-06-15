import { createServer } from "node:net";
import fs from "node:fs";

type Command = "PUBLISH" | "SUBSCRIBE" | "ACK";
type AvailableTopics = "users.v1" | "orders.v1";
type ConsumerId = string;
type Offset = number;

let consumerOffsets: Record<AvailableTopics, Record<ConsumerId, Offset>> = {};

const server = createServer((socket) => {
  socket.setEncoding("utf-8");
  socket.write("+Welcome to Mini Kafka\r\n");

  socket.on("data", (data: string) => {
    const [cmd, ...args] = data.trim().split(" ") as [Command, ...string[]];

    switch (cmd) {
      case "PUBLISH":
        const [topic, msg] = args as [AvailableTopics, string];

        fs.appendFileSync(`kafka/logs/${topic}.txt`, `${msg} \n`);

        break;

      case "SUBSCRIBE":
        console.log(cmd);
        break;

      case "ACK":
        syncOffsets();
        break;
    }

    console.log({ cmd, args });
  });
});

function syncOffsets() {
  fs.appendFileSync(
    "kafka/logs/offsets.json",
    JSON.stringify(consumerOffsets, null, 2)
  );

  console.log("🔄 Offsets synced.");
}

server.listen(9092);
