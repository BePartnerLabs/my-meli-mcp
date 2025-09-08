import { oAuthDiscoveryMetadata } from "better-auth/plugins";
import { auth } from "@lib/auth";
export const GET2 = oAuthDiscoveryMetadata(auth);

export const GET=async()=>{
    const res = {"authorization_servers":["https://scyphora.scalekit.dev/resources/res_89402811074218758"],"bearer_methods_supported":["header"],"resource":"https://my-meli.giorgiosaud.io/mcp","resource_documentation":"https://my-meli.giorgiosaud.io/mcp/docs","scopes_supported":[]};
    console.log(res);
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