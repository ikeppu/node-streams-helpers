// for i in `seq 1 100`; do node -e "process.stdout.write('$i-hello world\n')" >> largefile.txt; done

import { readFile } from "fs/promises";

// If it is a big file, use streams and buffers to read it in chunks
const data = (await readFile("./largefile.txt")).toString().split("\n");

console.log(data);

const LINES_PER_ITERACTION = 10;
const iterations = data.length / LINES_PER_ITERACTION;
console.log(`Total lines: ${data.length}, Iterations needed: ${iterations}`);

for (let i = 1; i < iterations; i++) {
  const start = i * LINES_PER_ITERACTION;
  const end = start + LINES_PER_ITERACTION;
  const chunk = data.slice(start, end);
  console.log(`Iteration ${i + 1}: Lines ${start + 1} to ${end}`);
  console.log(chunk);

  // Imagine this as the maximum 2GB buffer Node.js can handle per time
  const buffer = Buffer.from(chunk);

  const amountOfBytes = buffer.byteOffset;
  const bufferData = buffer.toString().split("\n");
  const amountOflines = bufferData.length;

  console.log(
    `processing ${bufferData} lines ${amountOflines} with byte offset ${amountOfBytes}`
  );
}
