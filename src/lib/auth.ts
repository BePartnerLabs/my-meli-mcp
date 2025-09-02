import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { passkey } from "better-auth/plugins/passkey";
import { db } from "@/db/drizzle"; // your drizzle instance

export const auth = betterAuth({
	emailAndPassword: {
		enabled: true,
	},
	database: drizzleAdapter(db, {
		provider: "pg", // or "mysql", "sqlite"
	}),
	// secret: process.env.BETTER_AUTH_SECRET!,
	// baseUrl: process.env.BETTER_AUTH_URL!,
	plugins: [username(), nextCookies(), passkey()],
});
