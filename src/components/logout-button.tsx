"use client";

import { cn } from "@components/lib/utils";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { Logout } from "@/actions/Logout";
import { Button } from "@/components/ui/button";

export function LogoutButton({
	className,
	...props
}: React.ComponentProps<"div">) {
	const router = useRouter();
	const [state, signInAction, isPending] = useActionState(Logout, null);
	if (state?.success) {
		router.push("/dashboard");
	}
	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<form className="p-6 md:p-8" action={signInAction}>
				<Button type="submit" className="w-full" disabled={isPending}>
					Logout
				</Button>
			</form>
		</div>
	);
}
