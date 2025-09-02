import getRepo from "@/repositories/Repositories";
import { toast } from "sonner";


export interface ActionResponse {
	success: boolean;
	message: string;
}

export async function Logout(): Promise<ActionResponse> {
	try {
		// Validate the form data
		const AuthRepository = getRepo("auth");
		await AuthRepository.signOut();

		// Here you would typically save the address to your database
		console.log("User Logged Out");
		toast.success("User logged out successfully! You will be redirected to the homepage.");
		return {
			success: true,
			message: "User Logged Out successfully!",
		};
	} catch (error) {
		console.error(error);
		return {
			success: false,
			message: "An unexpected error occurred",
		};
	}
}
