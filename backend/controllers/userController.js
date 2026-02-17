import bcrypt from "bcrypt";
import pool from "../config/db.js";
import jwt  from "jsonwebtoken";

/* ===============================
   REGISTER CONTROLLER
================================ */
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    /* ---------------------------
       BASIC VALIDATION
    --------------------------- */
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    /* ---------------------------
       CHECK EXISTING USER
    --------------------------- */
    const [existingUser] = await pool.query(
      "SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1",
      [email, username]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        message: "User already exists with this email or username",
      });
    }

    /* ---------------------------
       HASH PASSWORD
    --------------------------- */
    const passwordHash = await bcrypt.hash(password, 12);

    /* ---------------------------
       INSERT USER
    --------------------------- */
    const [result] = await pool.query(
      `
      INSERT INTO users 
        (username, email, password_hash, role, status)
      VALUES (?, ?, ?, 'user', 'active')
      `,
      [username, email, passwordHash]
    );

    return res.status(201).json({
      message: "Registration successful",
      userId: result.insertId,  
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};




export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    /* ---------------------------
       BASIC VALIDATION
    --------------------------- */
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    /* ---------------------------
       FIND USER
    --------------------------- */
    const [rows] = await pool.query(
      `
      SELECT id, username, email, password_hash, role, status
      FROM users
      WHERE email = ?
      LIMIT 1
      `,
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const user = rows[0];

    /* ---------------------------
       STATUS CHECK
    --------------------------- */
    if (user.status !== "active") {
      return res.status(403).json({
        message: "Account is not active",
      });
    }

    /* ---------------------------
       PASSWORD CHECK
    --------------------------- */
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      // optional: increment failed_login_attempts here
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    /* ---------------------------
       UPDATE LAST LOGIN
    --------------------------- */
    await pool.query(
      "UPDATE users SET last_login_at = NOW(), failed_login_attempts = 0 WHERE id = ?",
      [user.id]
    );

    /* ---------------------------
       CREATE JWT
    --------------------------- */
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    /* ---------------------------
       SET COOKIE
    --------------------------- */
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60, // 1 hour
    });

    /* ---------------------------
       RESPONSE
    --------------------------- */
    return res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};



export const verifyUser = async (req, res) => {
  try {
    const token = req.cookies.token;

    /* ---------------------------
       CHECK TOKEN
    --------------------------- */
    if (!token) {
      return res.status(401).json({
        authenticated: false,
        message: "Not authenticated",
      });
    }

    /* ---------------------------
       VERIFY JWT
    --------------------------- */
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    /* ---------------------------
       FETCH USER FROM DB
    --------------------------- */
    const [rows] = await pool.query(
      `
      SELECT id, username, email, role, status
      FROM users
      WHERE id = ?
      LIMIT 1
      `,
      [decoded.id]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        authenticated: false,
        message: "User not found",
      });
    }

    const user = rows[0];

    /* ---------------------------
       STATUS CHECK
    --------------------------- */
    if (user.status !== "active") {
      return res.status(403).json({
        authenticated: false,
        message: "Account inactive",
      });
    }

    /* ---------------------------
       SUCCESS
    --------------------------- */
    return res.json({
      authenticated: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role, // 🔥 user / admin
      },
    });
  } catch (error) {
    console.error("Verify User Error:", error);
    return res.status(401).json({
      authenticated: false,
      message: "Invalid or expired token",
    });
  }
};



export const logoutUser = (req, res) => {
  try {
    // destroy session
    req.session.destroy((err) => {
      if (err) {
        console.error("Session destroy error:", err);
        return res.status(500).json({ message: "Logout failed" });
      }

      // clear cookies
      res.clearCookie("rsk_trading", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });

      res.clearCookie("token"); // if JWT cookie used

      return res.json({ message: "Logged out successfully" });
    });
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({ message: "Logout failed" });
  }
};