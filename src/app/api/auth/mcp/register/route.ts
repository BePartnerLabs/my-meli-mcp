import { authClient } from "@/clients/auth-client";
import { auth } from "@/lib/auth";
import { NextRequest } from "next/server";

export const POST = async (req: NextRequest) => {
    
    const body = await req.json(); // Await the parsing of the JSON body
    try{
        body.token_endpoint_auth_method="none";
        const registeredApp=await auth.api.registerMcpClient({body});
        return registeredApp;

    }catch(e){
        console.error('Error registering app',e);
        return new Response('Error registering app', { status: 500 });
    }
};
