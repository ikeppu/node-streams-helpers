import { read } from "node:fs";
import { Readable, Writable, Transform } from "node:stream";

import { createWriteStream } from "node:fs";

// data source: file, database, website, anything you can consume on demand

const readable = Readable({
  read() {
    for (let i = 0; i < 1e6; i++) {
      const person = { id: i, name: `Person ${i}` };
      this.push(JSON.stringify(person) + "\n");
    }
    this.push(null);
  },
});
//   .on("data", (msg) => {
//     console.log("Readable data:", msg.toString());
//   })
//   .on("end", () => {
//     console.log("Readable ended");
//   });

const mapFields = Transform({
  transform(chunk, encoding, callback) {
    try {
      const data = JSON.parse(chunk);
      const result = `${data.id}: ${data.name.toUpperCase()}`;
      callback(null, result + "\n");
    } catch (error) {
      callback(error);
    }
  },
});

const mapHeaders = Transform({
  transform(chunk, encoding, callback) {
    this.counter = this.counter ?? 0;
    const header = "ID: NAME\n";
    if (this.counter) {
      return callback(null, chunk);
    }
    this.counter += 1;
    callback(null, header.concat(chunk));
  },
});

// const pipeline = readable.pipe(mapFields).pipe(mapHeaders).pipe(process.stdout);
const pipeline = readable
  .pipe(mapFields)
  .pipe(mapHeaders)
  .pipe(createWriteStream("output.csv"));

pipeline.on("end", () => {
  console.log("Pipeline finished writing to output.csv");
});

pipeline.on("error", (error) => {
  console.error("Pipeline error:", error);
});
