import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import session from "express-session";
import csrf from "csurf";
import userRouter from "./routes/userRouter.js";
import morgan from "morgan";
import { connectDb } from "./config/db.js";
import tokenRouter from "./routes/tokenRouter.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL;

app.use(
    helmet({
        crossOriginResourcePolicy: false, 
    })
)
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials:true,       
    })
)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); // logs concise colored output for dev
} else {
  app.use(
    morgan("combined", {
      skip: (req, res) => res.statusCode < 400, // log only errors in prod
    })
  );
}

connectDb();

app.use(
  session({
    name: "rsk_trading",
    secret: process.env.SESSION_SECRET || "supersecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60, // 1 hour
    },
  })
);

app.use((err, req, res, next) => {
  console.log("hitted")
  console.log(err.code)
  if (err.code === "EBADCSRFTOKEN") {
    return res.status(403).json({ message: "Invalid CSRF token" });
  }
  console.error("Server Error:", err);
  res.status(500).json({ message: "Server error" });
});

const csrfProtection = csrf({
    cookie:false, 
})



app.get(("/api/csrf-token"),csrfProtection, (req,res)=>{
  res.json({ csrfToken: req.csrfToken() });
});
app.use("/api/token",tokenRouter);
app.get("/",(req,res) =>{
  res.send("Rsk Trading Server is running "); 
});


// app.get("/api/verify-user", verifyUser);

app.use("/api",csrfProtection,userRouter);

app.listen(PORT, () =>{
    console.log("Server Running on Port",PORT );
});