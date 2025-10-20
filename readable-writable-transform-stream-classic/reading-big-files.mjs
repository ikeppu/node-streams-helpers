// for i in `seq 1 20`; do node -e "process.stdout.write('hello world\n'.repeat(1e7))" >> big.file; done
import { promises, createReadStream, statSync } from "node:fs";

const filename = "big.file";

try {
  //   const file = await promises.readFile(filename);
  //   console.log(`Read ${file.length / 1e9} GB from ${filename}`);
} catch (error) {
  console.error(`Error reading ${filename}:`, error);
}

const { size } = statSync(filename);
console.log(`File size from statSync: ${size / 1e9} GB`);

let chunkConsumed = 0;
const stream = createReadStream(filename)
  // 65K per readable chunk
  .once("data", (chunk) => {
    console.log(`Read first chunk of size: ${chunk.length / 1e6} MB`);
    // stream.destroy();
  })
  .on("readable", () => {
    let chunk;
    while (null !== (chunk = stream.read())) {
      console.log(`Read chunk of size: ${chunk.length / 1e6} MB`);
    }
  })
  .on("end", () => {
    console.log(`Finished reading stream from ${filename}`);
  })
  .on("error", (error) => {
    console.error(`Error reading stream from ${filename}:`, error);
  });
