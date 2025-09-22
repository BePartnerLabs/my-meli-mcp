import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	async headers() {
    	return [
      	{
	        source: "/api/auth/:path*", // Apply to all API routes
			headers: [
			{ key: "Access-Control-Allow-Credentials", value: "true" },
			{ key: "Access-Control-Allow-Origin", value: "*" }, // Replace with your frontend's origin
			{ key: "Access-Control-Allow-Methods", value: "GET,DELETE,PATCH,POST,OPTIONS,PUT" },
			{ key: "Access-Control-Allow-Headers", value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
			],
		},
		{
	        source: "/.well-known/:path", // Apply to all API routes
			headers: [
			{ key: "Access-Control-Allow-Credentials", value: "true" },
			{ key: "Access-Control-Allow-Origin", value: "*" }, // Replace with your frontend's origin
			{ key: "Access-Control-Allow-Methods", value: "GET,DELETE,PATCH,POST,OPTIONS,PUT" },
			{ key: "Access-Control-Max-Age", value: "3600" },
			{ key: "Access-Control-Allow-Headers", value: "mcp-protocol-version, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
			],
		},
		{
	        source: "/.well-known/:path/mcp", // Apply to all API routes
			headers: [
			{ key: "Access-Control-Allow-Credentials", value: "true" },
			{ key: "Access-Control-Allow-Origin", value: "*" }, // Replace with your frontend's origin
			{ key: "Access-Control-Allow-Methods", value: "GET,DELETE,PATCH,POST,OPTIONS,PUT" },
			{ key: "Access-Control-Max-Age", value: "3600" },
			{ key: "Access-Control-Allow-Headers", value: "mcp-protocol-version, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
			],
		},
		{
	        source: "/.well-known/:path/api/auth", // Apply to all API routes
			headers: [
			{ key: "Access-Control-Allow-Origin", value: "*" }, // Replace with your frontend's origin
			{ key: "Access-Control-Allow-Methods", value: "GET,DELETE,PATCH,POST,OPTIONS,PUT" },
			{ key: "Access-Control-Allow-Credentials", value: "true" },
			{ key: "Access-Control-Max-Age", value: "3600" },
			{ key: "Access-Control-Allow-Headers", value: "mcp-protocol-version, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
			],
		},
		
		];
	},
};

export default nextConfig;
