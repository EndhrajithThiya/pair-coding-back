import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

// fixed session id (both clients use same session)
const sessionId = "1234";

socket.on("connect", () => {
  console.log("✅ Connected to server:", socket.id);

  // join session
  socket.emit("join-session", sessionId);

  // wait 2 sec, then send code-change
  setTimeout(() => {
    const codeMsg = `print('Hello from ${socket.id}')`;
    console.log("✍️ Sending code-change:", codeMsg);
    socket.emit("code-change", { sessionId, code: codeMsg });
  }, 2000);
});

// receive updates
socket.on("code-update", (code) => {
  console.log("🔄 Code updated from server:", code);
});
