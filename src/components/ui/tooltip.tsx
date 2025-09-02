"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@components/lib/utils"

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "mymc-:bg-primary mymc-:text-primary-foreground mymc-:animate-in mymc-:fade-in-0 mymc-:zoom-in-95 mymc-:data-[state=closed]:animate-out mymc-:data-[state=closed]:fade-out-0 mymc-:data-[state=closed]:zoom-out-95 mymc-:data-[side=bottom]:slide-in-from-top-2 mymc-:data-[side=left]:slide-in-from-right-2 mymc-:data-[side=right]:slide-in-from-left-2 mymc-:data-[side=top]:slide-in-from-bottom-2 mymc-:z-50 mymc-:w-fit mymc-:origin-(--radix-tooltip-content-transform-origin) mymc-:rounded-md mymc-:px-3 mymc-:py-1.5 mymc-:text-xs mymc-:text-balance",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="mymc-:bg-primary mymc-:fill-primary mymc-:z-50 mymc-:size-2.5 mymc-:translate-y-[calc(-50%_-_2px)] mymc-:rotate-45 mymc-:rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
