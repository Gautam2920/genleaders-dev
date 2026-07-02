import { createServer } from "node:http";

import app from "./app.js";

import { env } from "../config/env.js";

const PORT = env.PORT;

export function startServer() {
    const server = createServer(app);

    server.listen(PORT, () => {
        console.log(
            `🚀 GenLeaders API running at http://localhost:${PORT}`
        );
    });
}