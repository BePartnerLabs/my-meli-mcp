import { signInFormSchema } from "@/actions/SignIn";
import { signUpFormSchema } from "@/actions/SignUp";
import { authClient } from "@clients/auth-client";
import z from "zod";

type signUpParams = z.infer<typeof signUpFormSchema>;
type signInParams = z.infer<typeof signInFormSchema>;
export class AuthRepository {
	async signUp(params: signUpParams) {
		return await authClient.signUp.email({
			...params,
		});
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
		return await authClient.getSession();
	}
}
