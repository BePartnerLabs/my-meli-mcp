import { usernameClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { passkeyClient } from "better-auth/client/plugins"
import { genericOAuthClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
	/** The base URL of the server (optional if you're using the same domain) */
	baseURL: process.env.BETTER_AUTH_URL!,
	plugins: [usernameClient(), passkeyClient(),genericOAuthClient()]
});
export const { signIn, signUp, useSession } = authClient;
