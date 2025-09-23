import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createMcpHandler } from "@vercel/mcp-adapter";
import type { Session } from "better-auth";
import { withMcpAuth } from "better-auth/plugins";
// Use zod v3 for MCP toolV3 compatibility
// import { z } from "zod/v3";
import { auth } from "@/lib/auth";
import { getCountries } from "@/mcp/tools/GetCountries";

const registerTools = async (server: McpServer, token: {accessToken:string}) => {
	
	getCountries(server, token.accessToken);
	// const rawInputSchema = {
	// 	message: z.string(),
	// };
	// const paramsTypes = z.object(rawInputSchema);
	// // Register a simple echo tool
	// server.registerTool(
	// 	"echo",
	// 	{
	// 		description: "Echo a message",
	// 		inputSchema: rawInputSchema,
	// 	},
	// 	// @ts-expect-error MCP SDK types are wrong here
	// 	async (params: z.infer<typeof paramsTypes>) => {
	// 		const token = await auth.api.getAccessToken({
	// 			body:{
	// 				providerId:"meli"
	// 			},
	// 		});
	// 		const validations = paramsTypes.safeParse(params);
	// 		if (!validations.success) {
	// 			return {
	// 				content: [
	// 					{
	// 						type: "text",
	// 						text: `Tool error: ${JSON.stringify(token)} ${JSON.stringify(validations.error)}`,
	// 					},
	// 				],
	// 			};
	// 		}
	// 		return {
	// 			content: [{ type: "text", text: `Tool echo: ${params.message}` }],
	// 		};
	// 	},
	// );
};
const handler = withMcpAuth(auth, async (req, session) => {
	const token = await auth.api.getAccessToken({
		body:{
			providerId:"meli",
			userId: session.userId
		},
	});
	// session contains the access token record with scopes and user ID
	return createMcpHandler(
		(server) => {
			registerTools(server, token);
		},
		{
			capabilities: {
				tools: {
					echo: {
						description: "My Meli MCP",
					},
				},
			},
		},
		{
			redisUrl: process.env.REDIS_URL,
			basePath: "/",
			verboseLogs: true,
			maxDuration: 60,
		},
	)(req);
});

export { handler as GET, handler as POST, handler as DELETE };
