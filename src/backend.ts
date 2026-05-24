import { Router } from "express";
import { idTokens, users } from "./data";
const router = Router();

router.post("/verify", (req, res) => {
  const { idToken } = req.body;
  if (!idToken) {
    console.log("idToken is missing in the request body");
    return res.status(400).json({ message: "idToken is required" });
  }

  const userId = idTokens.get(idToken);
  if (!userId) {
    console.log("Invalid idToken:", idToken);
    return res.status(401).json({ message: "Invalid idToken" });
  }

  const user = users.get(userId);
  if (!user) {
    console.log("User not found for idToken:", idToken);
    return res.status(401).json({ message: "Invalid idToken" });
  }

  res.status(200).json({
    id: user?.id,
    email: user?.email,
  });
});

router.put("/password", (req, res) => {
  const { idToken, newPassword } = req.body;
  if (!newPassword || !idToken) {
    return res
      .status(400)
      .json({ message: "newPassword and idToken are required" });
  }
  const userId = idTokens.get(idToken);
  if (!userId) {
    return res.status(401).json({ message: "Invalid idToken" });
  }
  const user = users.get(userId);
  if (!user) {
    return res.status(401).json({ message: "Invalid idToken" });
  }
  user.password = newPassword;
  users.set(userId, user);
  res.status(200).json({ message: "Password updated successfully" });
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

export default router;
