import { createMcpHandler } from "@vercel/mcp-adapter";
import { withMcpAuth } from "better-auth/plugins";
import { z } from "zod";
import { auth } from "@/lib/auth";

const handler = async (req:Request) => {
	const session = await auth.api.getMcpSession({
		headers: req.headers,
	});
	const wwwAuthenticateValue = `Bearer resource_metadata=${process.env.BETTER_AUTH_URL!}/api/auth/.well-known/oauth-protected-resource`;
	if (!session) {
		return Response.json(
			{
				jsonrpc: "2.0",
				error: {
					code: -32e3,
					message: "Unauthorized: Authentication required",
					"www-authenticate": wwwAuthenticateValue,
				},
				id: null,
			},
			{
				status: 401,
				headers: {
					"WWW-Authenticate": wwwAuthenticateValue,
				},
			},
		);
	}
};
withMcpAuth(auth, (req, session) => {
	// session contains the access token record with scopes and user ID
	return createMcpHandler(
		(server) => {
			server.tool(
				"echo",
				"Echo a message",
				{ message: z.string() },
				async ({ message }) => {
					return {
						content: [{ type: "text", text: `Tool echo: ${message}` }],
					};
				},
			);
		},
		{
			capabilities: {
				tools: {
					echo: {
						description: "Echo a message",
					},
				},
			},
		},
		{
			redisUrl: process.env.REDIS_URL,
			basePath: "/api",
			verboseLogs: true,
			maxDuration: 60,
		},
	)(req);
});

export { handler as GET, handler as POST, handler as DELETE };
