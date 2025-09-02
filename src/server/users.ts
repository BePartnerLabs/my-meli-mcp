"use server";
import { auth } from "@lib/auth";
import { signUpValidation } from "@/components/sign-up-form";

export const signIn = async (signInData: z.infer<typeof signUpValidation>) => {
	await signUpValidation.safeParseAsync(signInData);
	/// zod identify if is username or email
	await auth.api.signInUsername({
		body: {
			username: signInData.username,
			email: signInData.email,
			password: signInData.password,
		},
	});
};

export const signUp = async (signUpData: z.infer<typeof signUpValidation>) => {
	await signUpValidation.safeParseAsync(signUpData);
	await auth.api.signUpEmail({
		body: {
			email: signUpData.email,
			password: signUpData.password,
			name: signUpData.username,
		},
	});
};

// export const getSession = async () => {
//     const session = await auth.api.getSession()
//     console.log(session)
//     return session
// }
