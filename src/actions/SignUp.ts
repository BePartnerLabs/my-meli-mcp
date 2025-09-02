import { z } from "zod";
import getRepo from "@/repositories/Repositories";
import { toast } from "sonner";
import { AuthRepository } from "@/repositories/AuthRepository";

export const signUpFormSchema = z
	.object({
		name: z.string().min(2).max(100),
		email: z.email(),
		username: z.string().min(2).max(100),
		password: z
			.string()
			.min(10)
			.max(20)
			.regex(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,20}$/,
				"Password must contain al menos una mayúscula, una minúscula, un número y un caracter especial.",
			),
		passwordConfirm: z.string().min(10).max(20),
		displayUsername: z.string().min(2).max(100).optional(),
	})
	.refine((data) => data.password === data.passwordConfirm, {
		error: "Las contraseñas no coinciden",
		abort: true,
		path: ["passwordConfirm"],
	});
export interface ActionResponse {
	success: boolean;
	message: string;
	errors?: {
		[K in keyof z.infer<typeof signUpFormSchema>]?: {
			errors?: string[];
		};
	};
}

export async function signUp(
	prevState: ActionResponse | null,
	formData: FormData,
) {
		const rawData: z.infer<typeof signUpFormSchema> = {
			name: formData.get("name") as string,
			email: formData.get("email") as string,
			username: formData.get("username") as string,
			password: formData.get("password") as string,
			passwordConfirm: formData.get("passwordConfirm") as string,
			displayUsername: formData.get("displayUsername") as string | undefined,
		};
	try {

		// Validate the form data
		const validatedData = signUpFormSchema.safeParse(rawData);
		if (!validatedData.success) {
			const validatedDataErrors = z.treeifyError(validatedData.error);
			return {
				success: false,
				message: "Please fix the errors in the form",
				errors: validatedDataErrors.properties,
				rawData
			};
		}
		const AuthRepository = getRepo("auth") as AuthRepository;
		const response = await AuthRepository.signUp(validatedData.data);
		if(response?.error) {
			toast.error(response.error.message || "An unexpected error occurred");
			throw new TypeError(response.error.message);
		}
		// Here you would typically save the address to your database
		console.log("User Created:", validatedData.data);
		toast.success("User created successfully! You will be redirected to Dashboard.");
		return {
			success: true,
			rawData,
			message: "User created successfully!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			rawData,
			message: "An unexpected error occurred",
		};
	}
}
