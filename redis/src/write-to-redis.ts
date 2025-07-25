import { connect } from "net";

function writeToRedis() {
  const client = connect(6379, "localhost", () => {
    client.write("SET cringe-key-1 cring-value-1\r\n");
    client.write("SET cringe-key-2 cring-value-2\r\n");
    client.write("SET cringe-key-3 cring-value-3\r\n");
    client.write("SET cringe-key-4 cring-value-4\r\n");
    client.write("SET cringe-key-5 cring-value-5\r\n");
    client.write("SET cringe-key-6 cring-value-6\r\n");
    client.write("SET cringe-key-7 cring-value-7\r\n");
    client.write("SET cringe-key-8 cring-value-8\r\n");
    client.write("SET cringe-key-9 cring-value-9\r\n");
  });
}

writeToRedis();
