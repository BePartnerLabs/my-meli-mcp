"use client";

import Image from "next/image";
import {  useActionState, useId } from "react";
import { signIn } from "@/actions/SignIn";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@components/lib/utils";
import { useRouter } from "next/navigation";
import iaImage from "@images/ia.png";
import Link from "next/link";
import { getRepository } from "@/repositories/Repositories";
import { SocialSignIn } from "./social-sign-in";
const authRepo=getRepository("auth");
export function LoginForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	
	const router = useRouter();
	const emailOrUsernameId = useId();
	const passwordId = useId();
	const [state, signInAction, isPending] = useActionState(signIn, null);

	if(state?.success) {
		router.push("/dashboard")
	}

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card className="overflow-hidden p-0">
				<CardContent className="grid p-0 md:grid-cols-2">
					<div className="p-6 md:p-8">
						<div className="flex flex-col gap-6">
							<form className="flex flex-col gap-6" action={signInAction}>
							<div className="flex flex-col items-center text-center">
								<h1 className="text-2xl font-bold">Welcome back</h1>
								<p className="text-muted-foreground text-balance">
									Login to your Acme Inc account
								</p>
							</div>
							<div className="grid gap-3">
								<Label htmlFor={emailOrUsernameId}>Email or Username</Label>
								<Input
									id={emailOrUsernameId}
									defaultValue={state?.rawData?.emailOrUsername || ""}
									name="emailOrUsername"
									disabled={isPending}
									type="text"
									placeholder="m@example.com or username"
									required
								/>
							</div>
							<div className="grid gap-3">
								<div className="flex items-center">
									<Label htmlFor="password">Password</Label>
									<Link
										href="/"
										className="ml-auto text-sm underline-offset-2 hover:underline"
									>
										Forgot your password?
									</Link>
								</div>
								<Input 
								id={passwordId} 
								type="password"
								name="password"
								defaultValue={state?.rawData?.password || ""}
								required />
							</div>
							<Button type="submit" className="w-full" disabled={isPending}>
								Login
							</Button>
							</form>
							<div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
								<span className="bg-card text-muted-foreground relative z-10 px-2">
									Or continue with
								</span>
							</div>
							<SocialSignIn />
							<div className="text-center text-sm">
								Don&apos;t have an account?{" "}
								<Link href="/sign-up" className="underline underline-offset-4">
									Sign up
								</Link>
							</div>
						</div>
					</div>
					<div className="bg-muted relative hidden md:block">
						<Image
							src={iaImage}
							alt="Decorative background"
							fill={true}
							className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
						/>
					</div>
				</CardContent>
			</Card>
			<div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
				By clicking continue, you agree to our{" "}
				<Link href="/terms-of-service">Terms of Service</Link> and{" "}
				<Link href="/privacy-policy">Privacy Policy</Link>.
			</div>
		</div>
	);
}
