"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { XIcon } from "lucide-react"

import { cn } from "@components/lib/utils"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "mymc-:data-[state=open]:animate-in mymc-:data-[state=closed]:animate-out mymc-:data-[state=closed]:fade-out-0 mymc-:data-[state=open]:fade-in-0 mymc-:fixed mymc-:inset-0 mymc-:z-50 mymc-:bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "mymc-:bg-background mymc-:data-[state=open]:animate-in mymc-:data-[state=closed]:animate-out mymc-:fixed mymc-:z-50 mymc-:flex mymc-:flex-col mymc-:gap-4 mymc-:shadow-lg mymc-:transition mymc-:ease-in-out mymc-:data-[state=closed]:duration-300 mymc-:data-[state=open]:duration-500",
          side === "right" &&
            "mymc-:data-[state=closed]:slide-out-to-right mymc-:data-[state=open]:slide-in-from-right mymc-:inset-y-0 mymc-:right-0 mymc-:h-full mymc-:w-3/4 mymc-:border-l mymc-:sm:max-w-sm",
          side === "left" &&
            "mymc-:data-[state=closed]:slide-out-to-left mymc-:data-[state=open]:slide-in-from-left mymc-:inset-y-0 mymc-:left-0 mymc-:h-full mymc-:w-3/4 mymc-:border-r mymc-:sm:max-w-sm",
          side === "top" &&
            "mymc-:data-[state=closed]:slide-out-to-top mymc-:data-[state=open]:slide-in-from-top mymc-:inset-x-0 mymc-:top-0 mymc-:h-auto mymc-:border-b",
          side === "bottom" &&
            "mymc-:data-[state=closed]:slide-out-to-bottom mymc-:data-[state=open]:slide-in-from-bottom mymc-:inset-x-0 mymc-:bottom-0 mymc-:h-auto mymc-:border-t",
          className
        )}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="mymc-:ring-offset-background mymc-:focus:ring-ring mymc-:data-[state=open]:bg-secondary mymc-:absolute mymc-:top-4 mymc-:right-4 mymc-:rounded-xs mymc-:opacity-70 mymc-:transition-opacity mymc-:hover:opacity-100 mymc-:focus:ring-2 mymc-:focus:ring-offset-2 mymc-:focus:outline-hidden mymc-:disabled:pointer-events-none">
          <XIcon className="mymc-:size-4" />
          <span className="mymc-:sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("mymc-:flex mymc-:flex-col mymc-:gap-1.5 mymc-:p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mymc-:mt-auto mymc-:flex mymc-:flex-col mymc-:gap-2 mymc-:p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("mymc-:text-foreground mymc-:font-semibold", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("mymc-:text-muted-foreground mymc-:text-sm", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
