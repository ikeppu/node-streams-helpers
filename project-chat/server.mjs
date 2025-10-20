import net from "node:net";
import { randomUUID } from "node:crypto";
import { Writable } from "node:stream";

const users = new Map();

const notifySubscribers = (socketId, data) => {
  [...users.values()]
    .filter((userSocket) => userSocket.id !== socketId)
    .forEach((userSocket) => userSocket.write(data));
};

const broadcast = (socket) => {
  return Writable({
    write(chunk, encoding, callback) {
      const data = JSON.stringify({ id: socket.id, message: chunk.toString() });

      notifySubscribers(socket.id, data);

      callback(null, chunk);
    },
  });
};

const server = net.createServer((socket) => {
  console.log("Client connected");
  socket.pipe(broadcast(socket));
  //   socket.on("data", (data) => {
  //     console.log("Received data:", data.toString());
  //     socket.write(`Echo: ${data}`);
  //   });

  //   socket.on("end", () => {
  //     console.log("Client disconnected");
  //   });

  //   socket.on("error", (err) => {
  //     console.error("Socket error:", err);
  //   });
});

server.listen(3000, () => {
  console.log("Server listening on port 3000");
});

server.on("connection", (socket) => {
  //   console.log("New client connected:", socket.remoteAddress, socket.remotePort);
  socket.id = randomUUID();
  console.log("New client connected with ID:", socket.id);

  users.set(socket.id, socket);
  socket.write(JSON.stringify({ id: socket.id }));

  socket.on("close", () => {
    console.log("Client disconnected:", socket.id);
    users.delete(socket.id);
  });
});
