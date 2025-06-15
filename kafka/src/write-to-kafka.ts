import { connect } from "net";

const COMMAND = {
  PUBLISH: "PUBLISH",
  SUBSCRIBE: "SUBSCRIBE",
  ACK: "ACK",
};

function writeToKafka() {
  const client = connect(9092, "localhost", () => {
    // client.write(`${COMMAND.PUBLISH} topic.v1 message-3`);

    client.write(`${COMMAND.ACK} topic.v1 1`);
  });
}

writeToKafka();
