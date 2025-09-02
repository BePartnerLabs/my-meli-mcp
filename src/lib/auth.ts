import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { passkey } from "better-auth/plugins/passkey";
import { db } from "@/db/drizzle"; // your drizzle instance
import * as schema from "@/db/schema"; // your drizzle schema

export const auth = betterAuth({
	plugins: [username(), nextCookies(), passkey()],
	emailAndPassword: {
		enabled: true,
	},
	usernameAndPassword: {
		enabled: true,
	},
	passkey: {
		enabled: true,
	},
	database: drizzleAdapter(db, {
		provider: "pg", // or "mysql", "sqlite"
		schema,
	}),
	secret: process.env.BETTER_AUTH_SECRET!,
	baseUrl: process.env.BETTER_AUTH_URL!,
});
