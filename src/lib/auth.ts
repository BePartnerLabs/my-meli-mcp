import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import {
	genericOAuth,
	jwt,
	mcp,
	oidcProvider,
	openAPI,
	username,
} from "better-auth/plugins";
import { passkey } from "better-auth/plugins/passkey";
import { db } from "@/db/drizzle"; // your drizzle instance
import * as schema from "@/db/schema"; // your drizzle schema
import { getRepository } from "@/repositories/Repositories";

export const auth = betterAuth({
	appName: "MyMeliMCP",
	baseURL: process.env.BETTER_AUTH_URL!,
	mcpBaseURL: 'mcp',
	secret: process.env.BETTER_AUTH_SECRET!,
	socialProviders: {
		discord: {
			clientId: process.env.DISCORD_CLIENT_ID as string,
			clientSecret: process.env.DISCORD_CLIENT_SECRET as string,
		},
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID as string,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
		},
		github: {
			clientId: process.env.GITHUB_CLIENT_ID as string,
			clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
		},
	},
	plugins: [
		openAPI(),
		jwt(),
		username(),
		nextCookies(),
		passkey({
			rpID: "localhost",
			rpName: "MyMeliMCP",
			origin: process.env.BETTER_AUTH_URL!,
		}),
		genericOAuth({
			config: [
				{
					providerId: "meli",
					clientId: process.env.MERCADO_LIBRE_CLIENT_ID!,
					clientSecret: process.env.MERCADO_LIBRE_CLIENT_SECRET!,
					authorizationUrl: process.env.MERCADO_LIBRE_AUTH_URL!,
					tokenUrl: process.env.MERCADO_LIBRE_TOKEN_URL!,
					scopes: ["read", "write", "offline_access"],
					pkce: true,
					getUserInfo: async ({ accessToken }) => {
						const response = await fetch(
							"https://api.mercadolibre.com/users/me",
							{
								headers: {
									Authorization: `Bearer ${accessToken}`,
								},
							},
						);
						if (!response.ok) {
							throw new Error("Failed to fetch user info from MercadoLibre");
						}
						const data = await response.json();
						return {
							id: data.id,
							emailVerified: false,
							email: data.email,
							name: data.nickname,
							avatar: data.logo,
						};
					},
				},
			],
		}),
		oidcProvider({
			loginPage: "/login", // path to the login page+
			allowDynamicClientRegistration:true,
			scopes:["openid","profile","email","offline_access"],
			// ...other options
		}),
		mcp({
			loginPage: "/login",
		}),
	],
	session: {
		expiresIn: 60 * 60 * 24 * 7, // 7 days
		updateAge: 60 * 60 * 24, // 1 day (every 1 day the session expiration is updated)
		freshAge: 60 * 5, // 5 minutes (the time after which a session is no longer considered fresh)
	},

	emailVerification: {
		sendOnSignUp: true,
		sendVerificationEmail: async ({ user, url, token }, request) => {
			const repo = getRepository("email");
			console.log({ request });
			await repo.sendEmail({
				to: user.email,
				subject: "Verify your email address",
				text: `Click the link to verify your email: ${url} and ${token}`,
			});
		},
	},
	rateLimit: {
		window: 10, // time window in seconds
		max: 100, // max requests in the window
	},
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
	advanced: {
		useSecureCookies: process.env.NODE_ENV === "production",
	},
	logger: {
		disabled: false,
		level: "info",
		log: (level, message, ...args) => {
			// Custom logging implementation
			try {
				console[level](`[${level}] ${message}`, ...args);
			} catch (e) {
				console.log(`[${level}] ${message}`, ...args);
			}
		},
	},
	// account: {
	// 	updateAccountOnSignIn: true,
	// },
});
