import { z } from "zod";
import getRepo from "@/repositories/Repositories";
import { toast } from "sonner";

export const signInFormSchema = z
	.object({
		emailOrUsername: z.union([
			z.email(),
			z.string().min(2).max(100),
		]),
		password: z.string()
	})
	
export interface ActionResponse {
	success?: boolean;
	message?: string;
	errors?: {
		[K in keyof z.infer<typeof signInFormSchema>]?: {
			errors?: string[];
		};
	};
}

export async function signIn(
	prevState: ActionResponse | null,
	formData: FormData,
) {
	try {
		const rawData: z.infer<typeof signInFormSchema> = {
			emailOrUsername: formData.get("emailOrUsername") as string,
			password: formData.get("password") as string,
		};
		// Validate the form data
		const validatedData = signInFormSchema.safeParse(rawData);
		if (!validatedData.success) {
			const validatedDataErrors = z.treeifyError(validatedData.error);
			return {
				success: false,
				message: "Please fix the errors in the form",
				errors: validatedDataErrors.properties,
				rawData
			};
		}
		const AuthRepository = getRepo("auth");
		await AuthRepository.signIn(validatedData.data);

		// Here you would typically save the address to your database
		console.log("User Signed In:", validatedData.data);
		toast.success("User signed in successfully! You will be redirected to Dashboard.");
		return {
			success: true,
			rawData,
			message: "User signed in successfully!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			message: "An unexpected error occurred",
		};
	}
}
