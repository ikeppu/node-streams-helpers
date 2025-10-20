import net from "node:net";
import { PassThrough, Writable } from "node:stream";

import readline from "node:readline";

function log(message) {
  readline.cursorTo(process.stdout, 0);
  process.stdout.write(message);
  //   readline.clearLine(process.stdout, 1);
}

const output = new Writable({
  write(chunk, encoding, callback) {
    // process.stdout.write(chunk, encoding, callback);
    const { id, message } = JSON.parse(chunk);
    if (message) {
      log(`[${id}]: ${message}`);
    } else {
      log(`[${id}]: (no message)\n`);
    }

    log(`type: `);
    callback(null, chunk);
  },
});

const resetChatAfterSent = PassThrough();

resetChatAfterSent.on("data", () => {
  log(`type: `);
});

process.stdin.pipe(resetChatAfterSent).pipe(net.connect(3000)).pipe(output);
