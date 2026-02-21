import { users } from "@/data/users";
import bcrypt from "bcryptjs";

export async function POST(req) {
  const { email, password } = await req.json();

  if (users.find(u => u.email === email)) {
    return new Response(JSON.stringify({ error: "User already exists" }), { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);
  users.push({ email, password: hashed });

  return new Response(JSON.stringify({ message: "User registered" }), { status: 201 });
}