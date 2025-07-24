import { createServer } from "node:net";
import fs from "node:fs";

type Command = "PUBLISH" | "SUBSCRIBE" | "ACK";
type AvailableTopics = "users.v1" | "orders.v1";
type ConsumerId = string;
type Offset = number;

let consumerOffsets: Record<AvailableTopics, Record<ConsumerId, Offset>> = {
  "users.v1": {},
  "orders.v1": {},
};

const server = createServer((socket) => {
  socket.setEncoding("utf-8");
  socket.write("+Welcome to Mini Kafka\r\n");

  try {
    const savedOffsets = JSON.parse(
      fs.readFileSync("kafka/logs/offsets.json", "utf-8")
    );
    consumerOffsets = { ...consumerOffsets, ...savedOffsets };
  } catch (error) {
    // If file doesn't exist or is invalid, use default values
    console.log("No existing offsets found, using defaults");
  }

  socket.on("data", (data: string) => {
    const [cmd, ...args] = data.trim().split(" ") as [Command, ...string[]];

    switch (cmd) {
      case "PUBLISH": {
        const [topic, msg] = args as [AvailableTopics, string];

        fs.appendFileSync(`kafka/logs/${topic}.txt`, `${msg} \n`);

        break;
      }

      case "SUBSCRIBE": {
        const [topic, consumerId] = args as [AvailableTopics, string];

        // Initialize topic if it doesn't exist
        if (!consumerOffsets[topic]) {
          consumerOffsets[topic] = {};
        }

        const isAlreadySubscribedToTopic = Boolean(
          consumerOffsets[topic][consumerId]
        );

        if (isAlreadySubscribedToTopic) {
          break;
        }

        consumerOffsets[topic][consumerId] = 0;

        break;
      }

      case "ACK": {
        syncOffsets();
        break;
      }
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
