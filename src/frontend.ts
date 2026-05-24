import { Router } from "express";
import { idTokens, users, idGenerator } from "./data";
import { v4 } from "uuid";

const router = Router();

router.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    console.log("Email or password is missing in the request body");
    return res.status(400).json({ message: "Email and password are required" });
  }

  const newUser = {
    id: idGenerator.generate(),
    email,
    password,
  };

  users.set(newUser.id, newUser);

  const idToken = v4();
  idTokens.set(idToken, newUser.id);

  res.status(201).json({
    user: { id: newUser.id, email: newUser.email },
    idToken,
  });
});

router.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  const user = users.get(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  users.delete(id);
  idTokens.forEach((value, key) => {
    if (value === id) {
      idTokens.delete(key);
    }
  });
  res.status(200).json({ message: "User deleted successfully" });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    console.log("Email or password is missing in the request body");
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = Array.from(users.values()).find(
    (u) => u.email === email && u.password === password,
  );

  if (!user) {
    console.log(
      "Invalid email or password for email:",
      email,
      "and password:",
      password,
    );
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const idToken = v4();
  idTokens.set(idToken, user.id);
  console.log({ idToken });
  res.status(200).json({ idToken });
});

export default router;
