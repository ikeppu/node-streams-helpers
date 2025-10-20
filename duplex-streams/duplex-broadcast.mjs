import { Duplex, PassThrough, Writable } from "node:stream";
import { createReadStream, createWriteStream, write } from "node:fs";
import { randomUUID } from "node:crypto";

const consumers = [randomUUID(), randomUUID(), randomUUID()].map((id) => {
  return Writable({
    write(chunk, encoding, callback) {
      console.log(`Consumer ${id} received:`, chunk.toString());
      callback(null, chunk);
    },
  });
});

const onData = (chunk) => {
  consumers.forEach((consumer, index) => {
    // check if the consumer is still active
    if (consumer.writableEnded) {
      delete consumers[index];
      return;
    }

    consumer.write(chunk);
  });
};

const broadcast = PassThrough();
broadcast.on("data", onData);

const stream = Duplex.from({
  readable: createReadStream("./big.file"),
  writable: createWriteStream("./output.txt"),
});
// Stream
stream.pipe(broadcast).pipe(stream);
