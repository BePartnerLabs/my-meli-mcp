import { signInFormSchema } from "@/actions/SignIn";
import { signUpFormSchema } from "@/actions/SignUp";
import { authClient } from "@clients/auth-client";
import z from "zod";

type signInParams = z.infer<typeof signInFormSchema>;
export class AuthRepository {
	
	async linkPasskey(name:string) {
		await authClient.passkey.addPasskey({
			name
		})
	}
	async unlinkPasskey(id:string) {
		await authClient.passkey.deletePasskey({
			id
		})
	}
	async listPasskeys() {
		return await authClient.passkey.listUserPasskeys()
	}
	async updatePasskey(id:string, name:string) {
		await authClient.passkey.updatePasskey({
			id,
			name
		})
	}
	async signInWithDiscord(){
		return authClient.signIn.social({provider:"discord"})
	}
	async signInWithGoogle(){
		return authClient.signIn.social({provider:"google"})
	}
	async linkDiscord(){
		authClient.linkSocial({provider:"discord"})
	}
	async signUp(params: z.infer<typeof signUpFormSchema>) {
		return await authClient.signUp.email(params);
	}
	async signIn(params: signInParams) {
		const email = z.email().safeParse(params.emailOrUsername).success ? params.emailOrUsername : null;
		if(email){
			return authClient.signIn.email({
				...params,
				email,
			});
		}
		return authClient.signIn.username({
			...params,
			username: params.emailOrUsername,
		});
	}
	async signOut() {
		return await authClient.signOut();
	}
	async getSession() {
		return await authClient.useSession();
	}
}
