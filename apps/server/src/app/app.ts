import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "../config/env.js";
import routes from "./routes.js";

import { notFound } from "../middleware/notFound.js";
import { errorHandler } from "../middleware/errorHandler.js";

const app = express();

app.use(helmet());

app.use(
    cors({
        origin: env.CLIENT_URL,
        credentials: true,
    })
);

app.use(compression());

app.use(cookieParser());

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true,
    })
);

app.use(morgan("dev"));

app.use("/api", routes);

app.use(notFound);

app.use(errorHandler);

export default app;