import { parseArgs } from "node:util";
import { io } from "socket.io-client";

const { values } = parseArgs({
  options: {
    port: { type: "string", short: "p", default: "3000" },
    endpoint: { type: "string", short: "e", default: "/test" },
    token: { type: "string", short: "t" }, // Добавляем флаг для токена
  },
});

const normalizedEndpoint = values.endpoint.startsWith("/")
  ? values.endpoint
  : `/${values.endpoint}`;

const url = `http://localhost:${values.port}${normalizedEndpoint}`;

console.log(`Подключение к ${url}...`);

// Настраиваем параметры подключения
const socketOptions = {};

if (values.token) {
  // Способ 1: Стандартный объект auth в Socket.IO (рекомендуется)
  socketOptions.auth = {
    token: values.token,
  };

  // Способ 2: HTTP-заголовок (раскомментируйте, если сервер ждет Bearer в headers)
  // socketOptions.extraHeaders = {
  //   Authorization: `Bearer ${values.token}`,
  // };
}

const socket = io(url, socketOptions);

socket.on("connect", () => console.log("connected", socket.id));
socket.on("connect_error", (e) => console.error("error:", e.message));
socket.onAny((event, ...args) => console.log(event, ...args));
