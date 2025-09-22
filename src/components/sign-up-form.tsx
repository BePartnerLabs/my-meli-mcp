"use client";

import { cn } from "@components/lib/utils";
import iaImage from "@images/ia.png";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentProps, useActionState, useId } from "react";
import { signUp } from "@/actions/SignUp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SocialSignIn } from "./social-sign-in";

export function SignUpForm({ className, ...props }: ComponentProps<"div">) {
	const router = useRouter();
	const emailId = useId();
	const passwordId = useId();
	const userNameId = useId();
	const confirmPasswordId = useId();
	const [state, signUpAction, isPending] = useActionState(signUp, null);
	console.log(state);
	if (state?.success) {
		router.push("/dashboard");
	}
	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card className="overflow-hidden p-0">
				<CardContent className="grid p-0 md:grid-cols-2">
					<div className="p-6 md:p-8">
						<div className="flex flex-col gap-6">
							<form className="flex flex-col gap-6" action={signUpAction}>
								<div className="flex flex-col items-center text-center">
									<h1 className="text-2xl font-bold">Welcome To Meli MCP</h1>
									<p className="text-muted-foreground text-balance">
										Sign up to Meli MCP
									</p>
								</div>
								<div className="grid gap-3">
									<Label htmlFor={userNameId}>Username</Label>
									<Input
										disabled={isPending}
										id={userNameId}
										defaultValue={state?.rawData?.username || ""}
										name="username"
										type="text"
										placeholder="Username"
										className={state?.errors?.username ? "border-red-500" : ""}
										required
									/>
									<p className="text-xs text-muted-foreground">
										{state?.errors?.username?.errors[0]}
									</p>
								</div>
								<div className="grid gap-3">
									<Label htmlFor={userNameId}>Name</Label>
									<Input
										disabled={isPending}
										id={userNameId}
										defaultValue={state?.rawData?.name || ""}
										name="name"
										type="text"
										placeholder="Name"
										className={state?.errors?.name ? "border-red-500" : ""}
										required
									/>
									<p className="text-xs text-muted-foreground">
										{state?.errors?.name?.errors[0]}
									</p>
								</div>
								<div className="grid gap-3">
									<Label htmlFor={userNameId}>Display Name</Label>
									<Input
										disabled={isPending}
										id={userNameId}
										defaultValue={state?.rawData?.displayUsername || ""}
										name="displayUsername"
										type="text"
										placeholder="My Name"
										className={
											state?.errors?.displayUsername ? "border-red-500" : ""
										}
										required
									/>
									<p className="text-xs text-muted-foreground">
										{state?.errors?.displayUsername?.errors[0]}
									</p>
								</div>
								<div className="grid gap-3">
									<Label htmlFor={emailId}>Email</Label>
									<Input
										disabled={isPending}
										defaultValue={state?.rawData?.email || ""}
										id={emailId}
										type="email"
										name="email"
										placeholder="m@example.com"
										className={state?.errors?.email ? "border-red-500" : ""}
										required
									/>
									<p className="text-xs text-muted-foreground">
										{state?.errors?.email?.errors[0]}
									</p>
								</div>
								<div className="grid gap-3">
									<div className="flex items-center">
										<Label htmlFor={passwordId}>Password</Label>
									</div>
									<Input
										disabled={isPending}
										defaultValue={state?.rawData?.password || ""}
										name="password"
										showPasswordToggle={true}
										id={passwordId}
										type="password"
										className={state?.errors?.password ? "border-red-500" : ""}
										required
									/>
									<p className="text-xs text-muted-foreground">
										{state?.errors?.password?.errors[0]}
									</p>
								</div>
								<div className="grid gap-3">
									<div className="flex items-center">
										<Label htmlFor={confirmPasswordId}>Confirm Password</Label>
									</div>
									<Input
										id={confirmPasswordId}
										type="password"
										name="passwordConfirm"
										defaultValue={state?.rawData?.passwordConfirm || ""}
										showPasswordToggle={true}
										disabled={isPending}
										className={
											state?.errors?.passwordConfirm ? "border-red-500" : ""
										}
										required
									/>
									<p className="text-xs text-muted-foreground">
										{state?.errors?.passwordConfirm?.errors[0]}
									</p>
								</div>
								<Button type="submit" className="w-full">
									Sign up
								</Button>
							</form>

							<div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
								<span className="bg-card text-muted-foreground relative z-10 px-2">
									Or continue with
								</span>
							</div>
							<SocialSignIn />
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
				<Link href="/terms">Terms of Service</Link> and{" "}
				<Link href="/privacy">Privacy Policy</Link>.
			</div>
		</div>
	);
}
// ...existing code...
