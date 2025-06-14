import { connect } from "net";

function writeToRedis() {
  const client = connect(6379, "localhost", () => {
    client.write("SET cringe-key-2 cring-value-2");
  });
}

writeToRedis();
