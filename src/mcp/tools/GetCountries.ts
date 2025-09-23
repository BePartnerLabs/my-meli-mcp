import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { MeliRepository } from "@/repositories/MeliRepository";

export const getCountries = (server: McpServer, token: string ) => {
	const MeliRepo = new MeliRepository(token);
	server.registerTool(
		"getCountries",
		{
			description: "Get a list of countries supported by Mercado Libre",
			inputSchema: {},
		},
		async () => {
			try{
                const countries = await MeliRepo.getCountries();

                return {
					content: [
						{
							type: "text",
							text: JSON.stringify(countries),
						},
					],
				};
            }catch(error){
                return {
                    content: [
                        {
                            type: "text",
                            text: `Tool error: ${JSON.stringify(error)}`,
                        },
                    ],
                };
            }
		},
	);
};
