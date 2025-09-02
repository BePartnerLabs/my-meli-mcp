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
			callbackURL: "/dashboard",
		});
	}
	async signIn(params: signInParams) {
		const email = z.email().safeParse(params.emailOrUsername).success ? params.emailOrUsername : null;
		if(email){
			return await authClient.signIn.email({
				...params,
				email,
				callbackURL: "/dashboard",
			});
		}
		return await authClient.signIn.username({
			...params,
			username: params.emailOrUsername,
			callbackURL: "/dashboard",
		});
	}
	async signOut() {
		return await authClient.signOut();
	}
	async getSession() {
		return await authClient.getSession();
	}
}
