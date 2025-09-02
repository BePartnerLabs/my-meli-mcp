import { AuthRepository } from "./AuthRepository";
import { EmailRepository } from "./EmailRepository";

const repositories = {
	auth: new AuthRepository(),
	email: new EmailRepository()
} as const;

export default function (
	repo: keyof typeof repositories,
): (typeof repositories)[typeof repo] {
	return repositories[repo];
}
