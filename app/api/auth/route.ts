import { NextRequest, NextResponse } from "next/server";
import { randomBytes, scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
type Account = { email: string; salt: string; password: string };
type Store = { accounts: Account[]; sessions: Record<string, string> };
const directory = path.join(process.cwd(), ".devlinks-data");
const filename = path.join(directory, "accounts.json");
async function readStore(): Promise<Store> { try { return JSON.parse(await fs.readFile(filename, "utf8")); } catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return { accounts: [], sessions: {} }; throw error; } }
async function writeStore(store: Store) { await fs.mkdir(directory, { recursive: true }); await fs.writeFile(filename, JSON.stringify(store), { mode: 0o600 }); }
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
export async function GET(request: NextRequest) { const token = request.cookies.get("devlinks_session")?.value; const store = await readStore(); return NextResponse.json({ email: token ? store.sessions[digest(token)] || null : null }); }
export async function POST(request: NextRequest) {
 try {
  const { action, email: rawEmail, password } = await request.json();
  if (action === "logout") { const store = await readStore(); const token = request.cookies.get("devlinks_session")?.value; if (token) delete store.sessions[digest(token)]; await writeStore(store); const response = NextResponse.json({ ok: true }); response.cookies.set("devlinks_session", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 }); return response; }
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof password !== "string" || password.length < 8 || password.length > 256 || !["login", "register"].includes(action)) return NextResponse.json({ error: "Enter a valid email and a password of at least 8 characters." }, { status: 400 });
  const store = await readStore(); let account = store.accounts.find(item => item.email === email);
  if (action === "register") { if (account) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 }); const salt = randomBytes(16).toString("hex"); account = { email, salt, password: scryptSync(password, salt, 64).toString("hex") }; store.accounts.push(account); }
  else { if (!account) return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 }); const actual = scryptSync(password, account.salt, 64); const expected = Buffer.from(account.password, "hex"); if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 }); }
  const token = randomBytes(32).toString("hex"); store.sessions[digest(token)] = email; await writeStore(store); const response = NextResponse.json({ email }); response.cookies.set("devlinks_session", token, { httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:", path: "/", maxAge: 60 * 60 * 24 * 7 }); return response;
 } catch { return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 }); }
}
