import { oAuthProtectedResourceMetadata } from "better-auth/plugins";
import { auth } from "@/lib/auth";

export const GET = async ()=>{
  const resource = await auth.api.getMCPProtectedResource();

  return Response.json(resource)
};