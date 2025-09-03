import { AuthRepository } from "./AuthRepository";
import { EmailRepository } from "./EmailRepository";

const repositories = {
	auth: new AuthRepository(),
	email: new EmailRepository()
} as const;

type Repositories = typeof repositories;

export function getRepository<T extends keyof Repositories>(repo: T): Repositories[T] {
    return repositories[repo];
}

