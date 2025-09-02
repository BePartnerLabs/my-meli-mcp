import { authClient } from "@clients/auth-client";
import z from "zod";

export const signUpParams = z.object({
	email: z.email(),
	name: z.string().min(2).max(100),
	password: z
		.string()
		.min(10)
		.max(20)
		.regex(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,20}$/,
			"Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
		),
	username: z.string().min(2).max(100),
	displayUsername: z.string().min(2).max(100).optional(),
});

export const signInEmail = z.object({
	email: z.email(),
	password: z
		.string()
		.min(10)
		.max(20)
		.regex(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,20}$/,
			"Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
		),
});
export const signInUsername = z.object({
	username: z.string().min(2).max(100),
	password: z
		.string()
		.min(10)
		.max(20)
		.regex(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,20}$/,
			"Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
		),
});
type SignUpParams = z.infer<typeof signUpParams>;
type SignInEmailParams = z.infer<typeof signInEmail>;
type SignInUsernameParams = z.infer<typeof signInUsername>;
function isEmailParams(
	test: SignInEmailParams | SignInUsernameParams,
): test is SignInEmailParams {
	return (test as SignInEmailParams).email !== undefined;
}
export class AuthRepository {
	async signUp(params: SignUpParams) {
		return await authClient.signUp.email(params);
	}
	async signIn(params: SignInEmailParams | SignInUsernameParams) {
		if (isEmailParams(params)) {
			return await authClient.signIn.email(params);
		}
		return await authClient.signIn.username(params);
	}
	async signOut() {
		return await authClient.signOut();
	}
	async getSession() {
		return await authClient.getSession();
	}
}
