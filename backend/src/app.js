import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import router from "./routes/index.js";
import {
    errorHandler,
    notFound
} from "./middlewares/index.js";
// import passport from "./config/passport.js";


const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api", router);
app.use(notFound);

app.use(errorHandler);
// app.use(passport.initialize());

export default app;