import { AuthRepository } from "./AuthRepository";
import { EmailRepository } from "./EmailRepository";

const repositories = {
	auth: new AuthRepository(),
	email: new EmailRepository()
} as const;
export const getRepository=function (
	repo: keyof typeof repositories,
): (typeof repositories)[typeof repo] {
	return repositories[repo];
}

export default function (
	repo: keyof typeof repositories,
): (typeof repositories)[typeof repo] {
	return repositories[repo];
}
