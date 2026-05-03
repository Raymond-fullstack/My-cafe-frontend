import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mock Database
interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: "USER" | "STAFF" | "CASHIER" | "MANAGER";
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  balance: number;
}

const users: User[] = [
  {
    id: "1",
    fullName: "System Manager",
    email: "admin@university.edu",
    phone: "1234567890",
    passwordHash: bcrypt.hashSync("admin123", 10),
    role: "MANAGER",
    status: "ACTIVE",
    balance: 0,
  },
  {
    id: "2",
    fullName: "Emily Miller",
    email: "emily.m@university.edu",
    phone: "5551234567",
    passwordHash: bcrypt.hashSync("password123", 10),
    role: "USER",
    status: "ACTIVE",
    balance: 142.50,
  },
];

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

async function startServer() {
  const app = express();
  app.use(express.json());

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) return res.status(401).json({ message: "No token provided" });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
      req.user = user;
      next();
    });
  };

  const checkRole = (roles: string[]) => (req: any, res: any, next: any) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };

  // API Routes
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = users.find((u) => u.email === email);
    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "8h" }
    );
    res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role } });
  });

  app.post("/api/auth/register", (req, res) => {
    const { fullName, phone, email, password } = req.body;
    if (users.find((u) => u.email === email)) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      fullName,
      phone,
      email,
      passwordHash: bcrypt.hashSync(password, 10),
      role: "USER",
      status: "ACTIVE",
      balance: 0,
    };
    users.push(newUser);
    res.status(201).json({ message: "User registered successfully" });
  });

  // Me
  app.get("/api/auth/me", authenticateToken, (req: any, res) => {
    const user = users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const { passwordHash, ...safeUser } = user;
    res.json(safeUser);
  });

  // Manager Only: Staff Register
  app.post("/api/auth/staff/register", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    const { fullName, phone, email, password, role } = req.body;
    if (users.find((u) => u.email === email)) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      fullName,
      phone,
      email,
      passwordHash: bcrypt.hashSync(password, 10),
      role: role as any,
      status: "ACTIVE",
      balance: 0,
    };
    users.push(newUser);
    res.status(201).json({ message: "Staff registered successfully" });
  });

  // Manager Only: User Management
  app.get("/api/auth/manager/users", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    res.json(users.filter(u => u.role === "USER"));
  });

  app.delete("/api/auth/manager/users/:userId", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    const index = users.findIndex(u => u.id === req.params.userId && u.role === "USER");
    if (index === -1) return res.status(404).json({ message: "User not found" });
    users.splice(index, 1);
    res.json({ message: "User deleted" });
  });

  app.put("/api/auth/manager/users/:userId/balance", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    const user = users.find(u => u.id === req.params.userId && u.role === "USER");
    if (!user) return res.status(404).json({ message: "User not found" });
    user.balance = parseFloat(req.body.balance);
    res.json({ message: "Balance updated", balance: user.balance });
  });

  app.put("/api/auth/manager/users/:userId/status", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    const user = users.find(u => u.id === req.params.userId && u.role === "USER");
    if (!user) return res.status(404).json({ message: "User not found" });
    user.status = req.body.status;
    res.json({ message: "Status updated", status: user.status });
  });

  // Manager Only: Staff Management
  app.get("/api/auth/manager/staff", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    res.json(users.filter(u => u.role !== "USER"));
  });

  app.put("/api/auth/manager/staff/:staffId/role", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    const user = users.find(u => u.id === req.params.staffId && u.role !== "USER");
    if (!user) return res.status(404).json({ message: "Staff not found" });
    user.role = req.body.role;
    res.json({ message: "Role updated", role: user.role });
  });

  app.delete("/api/auth/manager/staff/:staffId", authenticateToken, checkRole(["MANAGER"]), (req, res) => {
    const index = users.findIndex(u => u.id === req.params.staffId && u.role !== "USER");
    if (index === -1) return res.status(404).json({ message: "Staff not found" });
    users.splice(index, 1);
    res.json({ message: "Staff deleted" });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
