import { authClient } from "@clients/auth-client";
import z from "zod";
import type { signInFormSchema } from "@/actions/SignIn";
import type { signUpFormSchema } from "@/actions/SignUp";

const callbackURL = "/dashboard";
type signInParams = z.infer<typeof signInFormSchema>;
export class AuthRepository {
	async linkPasskey(name: string) {
		await authClient.passkey.addPasskey({
			name,
		});
	}
	async unlinkPasskey(id: string) {
		await authClient.passkey.deletePasskey({
			id,
		});
	}
	async listPasskeys() {
		return await authClient.passkey.listUserPasskeys();
	}
	async updatePasskey(id: string, name: string) {
		await authClient.passkey.updatePasskey({
			id,
			name,
		});
	}

	async signInWithDiscord() {
		return authClient.signIn.social({ provider: "discord", callbackURL });
	}
	async signInWithGoogle() {
		return authClient.signIn.social({ provider: "google", callbackURL });
	}
	async signInWithGithub() {
		return authClient.signIn.social({ provider: "github", callbackURL });
	}
	async signInWithMeli() {
		return authClient.signIn.oauth2({ providerId: "meli", callbackURL });
	}
	async linkMeli() {
		return authClient.oauth2.link({ providerId: "meli", callbackURL });
	}
	async signInMeli() {
		return authClient.signIn.oauth2({ providerId: "meli", callbackURL });
	}
	async refreshMeliToken() {
		return authClient.refreshToken({
			providerId: "meli",
		});
	}
	async getMeliToken() {
		return authClient.getAccessToken({
			providerId: "meli", // or any other provider id
		});
	}

	async linkDiscord() {
		authClient.linkSocial({ provider: "discord", callbackURL });
	}
	async signUp(params: z.infer<typeof signUpFormSchema>) {
		return await authClient.signUp.email(params);
	}
	async signIn(params: signInParams) {
		const email = z.email().safeParse(params.emailOrUsername).success
			? params.emailOrUsername
			: null;
		if (email) {
			return authClient.signIn.email({
				...params,
				email,
				callbackURL,
			});
		}
		return authClient.signIn.username({
			...params,
			username: params.emailOrUsername,
			callbackURL,
		});
	}
	async signOut() {
		return await authClient.signOut();
	}
	async getSession() {
		return await authClient.useSession();
	}
	async listLinkedAccounts() {
		const { data } = await authClient.listAccounts();
		if (data) {
			return data;
		}
		return null;
	}
	async unlinkAccount(providerId: string) {
		console.log({ providerId });
		await authClient.unlinkAccount({ providerId });
	}
}
