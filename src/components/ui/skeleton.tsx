import { cn } from "@components/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("mymc-:bg-accent mymc-:animate-pulse mymc-:rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
