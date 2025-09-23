import { toast } from "sonner";
import { z } from "zod";
import { getRepository } from "@/repositories/Repositories";

export const signInFormSchema = z.object({
	emailOrUsername: z.union([z.email(), z.string().min(2).max(100)]),
	password: z.string(),
});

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
	_prevState: ActionResponse | null,
	formData: FormData,
) {
	const rawData: z.infer<typeof signInFormSchema> = {
		emailOrUsername: formData.get("emailOrUsername") as string,
		password: formData.get("password") as string,
	};
	// Validate the form data
	try {
		const validatedData = signInFormSchema.safeParse(rawData);
		if (!validatedData.success) {
			const validatedDataErrors = z.treeifyError(validatedData.error);
			return {
				success: false,
				message: "Please fix the errors in the form",
				errors: validatedDataErrors.properties,
				rawData,
			};
		}
		const AuthRepository = getRepository("auth");
		const response = await AuthRepository.signIn(validatedData.data);
		if (response?.error) {
			toast.error(response.error.message || "An unexpected error occurred");
			throw new TypeError(response.error.message);
		}
		toast.success(
			"User signed in successfully! You will be redirected to Dashboard.",
		);
		return {
			success: true,
			rawData,
			message: "User signed in successfully!",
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
export async function signInWithDiscord() {
	try {
		const AuthRepository = getRepository("auth");
		const response = await AuthRepository.signInWithDiscord();
		console.log({ response }, "signInWithDiscord");
		if (response?.error) {
			toast.error(response.error.message || "An unexpected error occurred");
			throw new TypeError(response.error.message);
		}
		toast.success("Redirecting to Discord Login.");
		return {
			success: true,
			message: "User redirected!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			message: "An unexpected error occurred",
		};
	}
}
export async function signInWithGoogle() {
	try {
		const AuthRepository = getRepository("auth");
		const response = await AuthRepository.signInWithGoogle();
		console.log({ response }, "signInWithGoogle");
		if (response?.error) {
			toast.error(response.error.message || "An unexpected error occurred");
			throw new TypeError(response.error.message);
		}
		toast.success("Redirecting to Google Login.");
		return {
			success: true,
			message: "User redirected!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			message: "An unexpected error occurred",
		};
	}
}
export async function signInWithGithub() {
	try {
		const AuthRepository = getRepository("auth");
		const response = await AuthRepository.signInWithGithub();
		console.log({ response }, "signInWithGithub");
		if (response?.error) {
			toast.error(response.error.message || "An unexpected error occurred");
			throw new TypeError(response.error.message);
		}
		toast.success("Redirecting to Google Login.");
		return {
			success: true,
			message: "User redirected!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			message: "An unexpected error occurred",
		};
	}
}

export async function signInWithMeli() {
	try {
		const AuthRepository = getRepository("auth");
		const response = await AuthRepository.signInMeli();
		console.log({ response }, "signInWithMeli");
		if (response?.error) {
			toast.error(response.error.message || "An unexpected error occurred");
			throw new TypeError(response.error.message);
		}
		toast.success("Redirecting to Meli Login.");
		return {
			success: true,
			message: "User redirected!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			message: "An unexpected error occurred",
		};
	}
}
