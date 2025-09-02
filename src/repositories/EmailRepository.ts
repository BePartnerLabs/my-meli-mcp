export class EmailRepository {
	async sendEmail(params:unknown) {
		console.log("Sending email with params:", {params})
		return { success: true };
	}
}
