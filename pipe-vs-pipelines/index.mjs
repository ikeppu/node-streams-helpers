// node -e "process.stdout.write('hello world\n'.repeat(1e7))" >> big.file

import { createServer, get } from "node:http";
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { setTimeout } from "node:timers/promises";
import { PassThrough } from "node:stream";

import { CallTracker, deepStrictEqual } from "node:assert";

const stream1 = createReadStream("./big.file");
const stream2 = createReadStream("./big.file");

createServer((req, res) => {
  // can consume partially stream
  stream1.pipe(res);
}).listen(3000, () => {
  console.log("Server listening on http://localhost:3000");
});

createServer(async (req, res) => {
  // ERR_STREAM_PREMATURE_CLOSE if you do not consume fully
  await pipeline(stream2, res);
}).listen(3001, () => {
  console.log("Server listening on http://localhost:3001");
});

// ------
await setTimeout(500);

const getHttpStream = (url) =>
  new Promise((resolve) => {
    get(url, (response) => resolve(response));
  });

const pass = () => PassThrough();
const streamPipe = await getHttpStream("http://localhost:3000");
streamPipe.pipe(pass());

const streamPipeline = await getHttpStream("http://localhost:3001");
streamPipeline.pipe(pass());

streamPipe.destroy();
streamPipeline.destroy();

const tracker = new CallTracker();
const fn = tracker.calls((msg) => {
  console.log("Uncaught Exception:", msg.mesage);
  deepStrictEqual(msg.message?.includes("ERR_STREAM_PREMATURE_CLOSE"), true);

  process.exit(0);
});

process.on("uncaughtException", fn);

await setTimeout(500);
tracker.verify();
