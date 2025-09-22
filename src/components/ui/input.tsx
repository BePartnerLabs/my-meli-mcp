"use client";

import { cn } from "@components/lib/utils";
import { type ComponentProps, useState } from "react";

function Input({
	className,
	type = "text",
	showPasswordToggle,
	...props
}: ComponentProps<"input"> & { showPasswordToggle?: boolean }) {
	const [visible, setVisible] = useState(false);
	const isToggle = !!showPasswordToggle && type === "password";
	const inputType = isToggle ? (visible ? "text" : "password") : type;

	return (
		<div className="relative">
			<input
				type={inputType}
				data-slot="input"
				className={cn(
					"file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
					"focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
					"aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
					isToggle && "pr-9",
					className,
				)}
				{...props}
			/>
			{isToggle ? (
				<button
					type="button"
					onClick={() => setVisible((v) => !v)}
					className={cn(
						"absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-muted-foreground hover:text-foreground",
						"outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]",
					)}
					aria-label={visible ? "Hide password" : "Show password"}
					tabIndex={-1}
					disabled={(props as ComponentProps<"input">).disabled}
				>
					{visible ? (
						// Eye-off icon
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							className="size-4"
							aria-hidden
						>
							<title>Hide password</title>
							<path
								d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l2.052 2.052C2.32 7.065 1.03 8.89.293 10.2a2.36 2.36 0 0 0 0 2.2C2.143 15.68 6.463 20 12 20c2.212 0 4.234-.67 6.01-1.746l2.46 2.46a.75.75 0 1 0 1.06-1.06L3.53 2.47ZM12 18.5c-4.86 0-8.69-3.83-10.24-6.25a.86.86 0 0 1 0-.5c.68-1.14 1.86-2.81 3.54-4.19l2.39 2.39A5 5 0 0 0 12 17a5 5 0 0 0 4.04-2.12l1.37 1.37A10.9 10.9 0 0 1 12 18.5Zm2.57-4.43 1.09 1.09A3.5 3.5 0 0 1 10.84 9.4l1.1 1.1a1.5 1.5 0 0 0 1.64 1.64Z"
								fill="currentColor"
							/>
						</svg>
					) : (
						// Eye icon
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							className="size-4"
							aria-hidden
						>
							<title>Show password</title>
							<path
								d="M12 4.5c-5.537 0-9.857 4.32-11.707 7.5a2.36 2.36 0 0 0 0 2c1.85 3.18 6.17 7.5 11.707 7.5s9.857-4.32 11.707-7.5a2.36 2.36 0 0 0 0-2C21.857 8.82 17.537 4.5 12 4.5Zm0 12.5a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
								fill="currentColor"
							/>
						</svg>
					)}
				</button>
			) : null}
		</div>
	);
}

export { Input };
