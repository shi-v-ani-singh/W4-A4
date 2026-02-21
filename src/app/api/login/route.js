import { users } from "@/data/users";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  const { email, password } = await req.json();
  const user = users.find(u => u.email === email);

  if (!user) return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return new Response(JSON.stringify({ error: "Invalid password" }), { status: 401 });

  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });

  return new Response(JSON.stringify({ token }), { status: 200 });
}