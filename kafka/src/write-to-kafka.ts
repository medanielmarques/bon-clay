import { connect } from "node:net";

const COMMAND = {
  PUBLISH: "PUBLISH",
  SUBSCRIBE: "SUBSCRIBE",
  ACK: "ACK",
};

const AVAILABLE_TOPICS = {
  "users.v1": "users.v1",
  "orders.v1": "orders.v1",
};

function writeToKafka() {
  const client = connect(9092, "localhost", () => {
    // client.write(
    //   `${COMMAND.PUBLISH} ${AVAILABLE_TOPICS["users.v1"]} message-3`
    // );

    client.write(`${COMMAND.SUBSCRIBE} topic.v1 consumer-id-1`);
  });
}

writeToKafka();
