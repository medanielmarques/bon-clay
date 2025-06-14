import { connect } from "net";

const command = {
  PUBLISH: "PUBLISH",
  SUBSCRIBE: "SUBSCRIBE",
  ACK: "ACK",
};

function writeToKafka() {
  const client = connect(9092, "localhost", () => {
    client.write(`${command.PUBLISH} topic.v1 message2`);
  });
}

writeToKafka();
