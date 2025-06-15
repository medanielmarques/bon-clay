import { createServer } from "net";

type Command = "PUBLISH" | "SUBSCRIBE" | "ACK";
type Topic = string;
type Message = string;

const topics = new Map<Topic, Message[]>();

const server = createServer((socket) => {
  socket.setEncoding("utf-8");
  socket.write("+Welcome to Mini Kafka\r\n");

  socket.on("data", (data: string) => {
    const [cmd, ...args] = data.trim().split(" ") as [Command, ...string[]];

    // PUBLISH topic.v1 message
    // cmd = "PUBLISH"
    // args = ["topic.v1", "message"]

    switch (cmd) {
      case "PUBLISH": {
        const [topic, msg] = args;

        if (!topics.has(topic)) {
          topics.set(topic, []);
        }

        topics.get(topic)?.push(msg);

        break;
      }

      case "SUBSCRIBE": {
        break;
      }

      case "ACK": {
        const [topic, offset] = args as [string, string];

        topics.get(topic)?.splice(parseInt(offset), 1);
        break;
      }
    }

    console.log({ cmd, args, topics });
  });
});

server.listen(9092);
