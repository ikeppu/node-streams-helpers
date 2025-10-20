import { Duplex, Transform } from "node:stream";

const server = Duplex({
  // Object mode consume more memory but is easier to work with
  objectMode: true,
  write(chunk, encoding, callback) {
    // Process the incoming chunk
    console.log("Writing:", chunk);
    callback();
  },
  read(size) {
    const everySecond = (intervalContext) => {
      this.counter = this.counter ?? 0;
      if (this.counter++ <= 5) {
        this.push(`My name is Andrejs[${this.counter}]`);
        return;
      }
      clearInterval(intervalContext);
      this.push(null);
    };

    setInterval(function () {
      everySecond(this);
    });
  },
});

server.write("Client says hello!", "utf-8");

server.push("Server says hi!");

const transformToUpperCase = Transform({
  objectMode: true,
  transform(chunk, encoding, callback) {
    const upperCased = chunk.toUpperCase();
    callback(null, upperCased);
  },
});

server.pipe(transformToUpperCase).pipe(server);
