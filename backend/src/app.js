import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import "dotenv/config";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import connectToDB from "./db/db.js";
import { limiter } from "./helpers/rateLimit.js";
import { notFound } from "./middlewares/notFound.js";
import emailRoute from "./routes/admin/email.route.js";
import imageRoute from "./routes/admin/image.route.js";
import projectRoute from "./routes/admin/project.route.js";
import toolRoute from "./routes/admin/tool.route.js";
import authRoute from "./routes/auth/auth.route.js";

const app = express();

const PORT = process.env.PORT || 8000;

// Logger
app.use(morgan("dev"));

// Trust Proxy
app.set("trust proxy", 1);

// Security Middleware
app.use(helmet());

// CORS Configuration
app.use(
	cors({
		origin: [process.env.CLIENT_URL, process.env.ADMIN_URL, process.env.PROD_URL],
		methods: ["GET", "POST", "PUT", "DELETE"],
		credentials: true,
	})
);

app.use(cookieParser());
app.use(express.json({ limit: "5mb" }));

// Apply Compression Globally
app.use(compression());

// Rate Limiting
app.use(limiter);

// Connect to DB
connectToDB();

// Routes
app.use("/api/auth", authRoute);
app.use("/api/admin/tool", toolRoute);
app.use("/api/admin/image", imageRoute);
app.use("/api/admin/project", projectRoute);
app.use("/api/admin/email", emailRoute);

app.get("/", (req, res) => {
	res.status(200).json("Server is up & running");
});

// 404 Not Found Middleware
app.use(notFound);

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
