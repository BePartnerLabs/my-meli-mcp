import { auth } from "@/lib/auth";

export const GET=async()=>{
    const res = await auth.api.getMCPProtectedResource();
    console.log(res);
    res.resource=process.env.BETTER_AUTH_URL!+'/mcp'
    return new Response(JSON.stringify(res), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Max-Age": "86400"
      }
    });
}