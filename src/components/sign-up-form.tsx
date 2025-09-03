"use client";

import iaImage from "@images/ia.png";
import Image from "next/image";
import { useActionState, useId } from "react";
import { signUp } from "@/actions/SignUp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@components/lib/utils";
import { useRouter } from "next/navigation";



export function SignUpForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	const router = useRouter();
	const emailId = useId();
	const passwordId = useId();
	const userNameId = useId();
	const confirmPasswordId = useId();
	const [state, signUpAction, isPending] = useActionState(signUp, null);
	console.log(state)
	if(state?.success) {
		router.push("/dashboard")
	}
	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card className="overflow-hidden p-0">
				<CardContent className="grid p-0 md:grid-cols-2">
					<form className="p-6 md:p-8" action={signUpAction}>
						<div className="flex flex-col gap-6">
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
									className={
										state?.errors?.email ? "border-red-500" : ""
									}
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
									className={
										state?.errors?.password ? "border-red-500" : ""
									}
									required />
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
									required />
								<p className="text-xs text-muted-foreground">
									{state?.errors?.passwordConfirm?.errors[0]}
								</p>
							</div>
							<Button type="submit" className="w-full">
								Sign up
							</Button>
							<div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
								<span className="bg-card text-muted-foreground relative z-10 px-2">
									Or continue with
								</span>
							</div>
							<div className="grid grid-cols-3 gap-4">
								<Button variant="outline" type="button" className="w-full">
									
									<svg viewBox="0 0 256 199" width="256" height="199" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid">
										<title>Discord logo</title>

										<path d="M216.856 16.597A208.502 208.502 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046-19.692-2.961-39.203-2.961-58.533 0-1.832-4.4-4.55-9.933-6.846-14.046a207.809 207.809 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161.094 161.094 0 0 0 79.735 175.3a136.413 136.413 0 0 1-21.846-10.632 108.636 108.636 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a131.66 131.66 0 0 0 5.355 4.237 136.07 136.07 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848 21.142-6.58 42.646-16.637 64.815-33.213 5.316-56.288-9.08-105.09-38.056-148.36ZM85.474 135.095c-12.645 0-23.015-11.805-23.015-26.18s10.149-26.2 23.015-26.2c12.867 0 23.236 11.804 23.015 26.2.02 14.375-10.148 26.18-23.015 26.18Zm85.051 0c-12.645 0-23.014-11.805-23.014-26.18s10.148-26.2 23.014-26.2c12.867 0 23.236 11.804 23.015 26.2 0 14.375-10.148 26.18-23.015 26.18Z" fill="#5865F2"/>
									</svg>
									<span className="sr-only">Login with Discord</span>
								</Button>
								<Button variant="outline" type="button" className="w-full">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
										<title>Google logo</title>
										<path
											d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
											fill="currentColor"
										/>
									</svg>
									<span className="sr-only">Login with Google</span>
								</Button>
								<Button variant="outline" type="button" className="w-full">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
										<title>Meta logo</title>
										<path
											d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
											fill="currentColor"
										/>
									</svg>
									<span className="sr-only">Login with Meta</span>
								</Button>
							</div>
						</div>
					</form>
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
				<a href="/terms">Terms of Service</a> and{" "}
				<a href="/privacy">Privacy Policy</a>.
			</div>
		</div>
	);
}
// ...existing code...
