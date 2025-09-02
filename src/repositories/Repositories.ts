import { AuthRepository } from "./AuthRepository";

const repositories = {
	auth: new AuthRepository(),
} as const;

export default function (
	repo: keyof typeof repositories,
): (typeof repositories)[typeof repo] {
	return repositories[repo];
}
