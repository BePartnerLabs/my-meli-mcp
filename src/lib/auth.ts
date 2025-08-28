import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db/drizzle"; // your drizzle instance
import { passkey } from "better-auth/plugins/passkey"
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true
  },
  database: drizzleAdapter(db, {
    provider: "pg", // or "mysql", "sqlite"
  }),
  // secret: process.env.BETTER_AUTH_SECRET!,
  // baseUrl: process.env.BETTER_AUTH_URL!,
  plugins: [
    nextCookies(),
    passkey()
  ]
});