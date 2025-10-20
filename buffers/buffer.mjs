const buffer = Buffer.alloc(5);
buffer.fill("hi", 0, 2);
buffer.fill(0x3a, 2, 3);
buffer.fill(0x29, 4, 5);

// ! It will throw a error because "h" is 2 bytes while only 1 byte space is available
// buffer.fill("h", 5, 6);

console.log(buffer);
console.log(buffer.toString()); // Output: "hihih"

const anotherBuffer = Buffer.alloc(6);
anotherBuffer.set(buffer, buffer.byteOffset);
anotherBuffer.fill("h", 5, 6);

// anotherBuffer.fill("h", 6, 7);

console.log(anotherBuffer);
console.log(anotherBuffer.toString()); // Output: "hihih\0"
console.log(buffer.toString(), buffer, buffer.byteOffset, buffer.byteLength);

// Mostly used
const withBufferFrom = Buffer.from("hello world");
console.log(withBufferFrom);
console.log(withBufferFrom.toString());
withBufferFrom.fill("x", 5, 7);
console.log(withBufferFrom.toString()); // Output: "hellxx world"
console.log(withBufferFrom);
