"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, VariantProps } from "class-variance-authority"
import { PanelLeftIcon } from "lucide-react"

import { useIsMobile } from "@hooks/use-mobile"
import { cn } from "@components/lib/utils"
import { Button } from "@components/ui/button"
import { Input } from "@components/ui/input"
import { Separator } from "@components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@components/ui/sheet"
import { Skeleton } from "@components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "mymc-:group/sidebar-wrapper mymc-:has-data-[variant=inset]:bg-sidebar mymc-:flex mymc-:min-h-svh mymc-:w-full",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "mymc-:bg-sidebar mymc-:text-sidebar-foreground mymc-:flex mymc-:h-full mymc-:w-(--sidebar-width) mymc-:flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="mymc-:bg-sidebar mymc-:text-sidebar-foreground mymc-:w-(--sidebar-width) mymc-:p-0 mymc-:[&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="mymc-:sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="mymc-:flex mymc-:h-full mymc-:w-full mymc-:flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className="mymc-:group mymc-:peer mymc-:text-sidebar-foreground mymc-:hidden mymc-:md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "mymc-:relative mymc-:w-(--sidebar-width) mymc-:bg-transparent mymc-:transition-[width] mymc-:duration-200 mymc-:ease-linear",
          "mymc-:group-data-[collapsible=offcanvas]:w-0",
          "mymc-:group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "mymc-:group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "mymc-:group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        data-slot="sidebar-container"
        className={cn(
          "mymc-:fixed mymc-:inset-y-0 mymc-:z-10 mymc-:hidden mymc-:h-svh mymc-:w-(--sidebar-width) mymc-:transition-[left,right,width] mymc-:duration-200 mymc-:ease-linear mymc-:md:flex",
          side === "left"
            ? "mymc-:left-0 mymc-:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "mymc-:right-0 mymc-:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "mymc-:p-2 mymc-:group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "mymc-:group-data-[collapsible=icon]:w-(--sidebar-width-icon) mymc-:group-data-[side=left]:border-r mymc-:group-data-[side=right]:border-l",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="mymc-:bg-sidebar mymc-:group-data-[variant=floating]:border-sidebar-border mymc-:flex mymc-:h-full mymc-:w-full mymc-:flex-col mymc-:group-data-[variant=floating]:rounded-lg mymc-:group-data-[variant=floating]:border mymc-:group-data-[variant=floating]:shadow-sm"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn("mymc-:size-7", className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span className="mymc-:sr-only">Toggle Sidebar</span>
    </Button>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "mymc-:hover:after:bg-sidebar-border mymc-:absolute mymc-:inset-y-0 mymc-:z-20 mymc-:hidden mymc-:w-4 mymc-:-translate-x-1/2 mymc-:transition-all mymc-:ease-linear mymc-:group-data-[side=left]:-right-4 mymc-:group-data-[side=right]:left-0 mymc-:after:absolute mymc-:after:inset-y-0 mymc-:after:left-1/2 mymc-:after:w-[2px] mymc-:sm:flex",
        "mymc-:in-data-[side=left]:cursor-w-resize mymc-:in-data-[side=right]:cursor-e-resize",
        "mymc-:[[data-side=left][data-state=collapsed]_&]:cursor-e-resize mymc-:[[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "mymc-:hover:group-data-[collapsible=offcanvas]:bg-sidebar mymc-:group-data-[collapsible=offcanvas]:translate-x-0 mymc-:group-data-[collapsible=offcanvas]:after:left-full",
        "mymc-:[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "mymc-:[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "mymc-:bg-background mymc-:relative mymc-:flex mymc-:w-full mymc-:flex-1 mymc-:flex-col",
        "mymc-:md:peer-data-[variant=inset]:m-2 mymc-:md:peer-data-[variant=inset]:ml-0 mymc-:md:peer-data-[variant=inset]:rounded-xl mymc-:md:peer-data-[variant=inset]:shadow-sm mymc-:md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("mymc-:bg-background mymc-:h-8 mymc-:w-full mymc-:shadow-none", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("mymc-:flex mymc-:flex-col mymc-:gap-2 mymc-:p-2", className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("mymc-:flex mymc-:flex-col mymc-:gap-2 mymc-:p-2", className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mymc-:bg-sidebar-border mymc-:mx-2 mymc-:w-auto", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "mymc-:flex mymc-:min-h-0 mymc-:flex-1 mymc-:flex-col mymc-:gap-2 mymc-:overflow-auto mymc-:group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("mymc-:relative mymc-:flex mymc-:w-full mymc-:min-w-0 mymc-:flex-col mymc-:p-2", className)}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "mymc-:text-sidebar-foreground/70 mymc-:ring-sidebar-ring mymc-:flex mymc-:h-8 mymc-:shrink-0 mymc-:items-center mymc-:rounded-md mymc-:px-2 mymc-:text-xs mymc-:font-medium mymc-:outline-hidden mymc-:transition-[margin,opacity] mymc-:duration-200 mymc-:ease-linear mymc-:focus-visible:ring-2 mymc-:[&>svg]:size-4 mymc-:[&>svg]:shrink-0",
        "mymc-:group-data-[collapsible=icon]:-mt-8 mymc-:group-data-[collapsible=icon]:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "mymc-:text-sidebar-foreground mymc-:ring-sidebar-ring mymc-:hover:bg-sidebar-accent mymc-:hover:text-sidebar-accent-foreground mymc-:absolute mymc-:top-3.5 mymc-:right-3 mymc-:flex mymc-:aspect-square mymc-:w-5 mymc-:items-center mymc-:justify-center mymc-:rounded-md mymc-:p-0 mymc-:outline-hidden mymc-:transition-transform mymc-:focus-visible:ring-2 mymc-:[&>svg]:size-4 mymc-:[&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "mymc-:after:absolute mymc-:after:-inset-2 mymc-:md:after:hidden",
        "mymc-:group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("mymc-:w-full mymc-:text-sm", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("mymc-:flex mymc-:w-full mymc-:min-w-0 mymc-:flex-col mymc-:gap-1", className)}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("mymc-:group/menu-item mymc-:relative", className)}
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  "mymc-:peer/menu-button mymc-:flex mymc-:w-full mymc-:items-center mymc-:gap-2 mymc-:overflow-hidden mymc-:rounded-md mymc-:p-2 mymc-:text-left mymc-:text-sm mymc-:outline-hidden mymc-:ring-sidebar-ring mymc-:transition-[width,height,padding] mymc-:hover:bg-sidebar-accent mymc-:hover:text-sidebar-accent-foreground mymc-:focus-visible:ring-2 mymc-:active:bg-sidebar-accent mymc-:active:text-sidebar-accent-foreground mymc-:disabled:pointer-events-none mymc-:disabled:opacity-50 mymc-:group-has-data-[sidebar=menu-action]/menu-item:pr-8 mymc-:aria-disabled:pointer-events-none mymc-:aria-disabled:opacity-50 mymc-:data-[active=true]:bg-sidebar-accent mymc-:data-[active=true]:font-medium mymc-:data-[active=true]:text-sidebar-accent-foreground mymc-:data-[state=open]:hover:bg-sidebar-accent mymc-:data-[state=open]:hover:text-sidebar-accent-foreground mymc-:group-data-[collapsible=icon]:size-8! mymc-:group-data-[collapsible=icon]:p-2! mymc-:[&>span:last-child]:truncate mymc-:[&>svg]:size-4 mymc-:[&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "mymc-:hover:bg-sidebar-accent mymc-:hover:text-sidebar-accent-foreground",
        outline:
          "mymc-:bg-background mymc-:shadow-[0_0_0_1px_hsl(var(--sidebar-border))] mymc-:hover:bg-sidebar-accent mymc-:hover:text-sidebar-accent-foreground mymc-:hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "mymc-:h-8 mymc-:text-sm",
        sm: "mymc-:h-7 mymc-:text-xs",
        lg: "mymc-:h-12 mymc-:text-sm mymc-:group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const Comp = asChild ? Slot : "button"
  const { isMobile, state } = useSidebar()

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        "mymc-:text-sidebar-foreground mymc-:ring-sidebar-ring mymc-:hover:bg-sidebar-accent mymc-:hover:text-sidebar-accent-foreground mymc-:peer-hover/menu-button:text-sidebar-accent-foreground mymc-:absolute mymc-:top-1.5 mymc-:right-1 mymc-:flex mymc-:aspect-square mymc-:w-5 mymc-:items-center mymc-:justify-center mymc-:rounded-md mymc-:p-0 mymc-:outline-hidden mymc-:transition-transform mymc-:focus-visible:ring-2 mymc-:[&>svg]:size-4 mymc-:[&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "mymc-:after:absolute mymc-:after:-inset-2 mymc-:md:after:hidden",
        "mymc-:peer-data-[size=sm]/menu-button:top-1",
        "mymc-:peer-data-[size=default]/menu-button:top-1.5",
        "mymc-:peer-data-[size=lg]/menu-button:top-2.5",
        "mymc-:group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "mymc-:peer-data-[active=true]/menu-button:text-sidebar-accent-foreground mymc-:group-focus-within/menu-item:opacity-100 mymc-:group-hover/menu-item:opacity-100 mymc-:data-[state=open]:opacity-100 mymc-:md:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "mymc-:text-sidebar-foreground mymc-:pointer-events-none mymc-:absolute mymc-:right-1 mymc-:flex mymc-:h-5 mymc-:min-w-5 mymc-:items-center mymc-:justify-center mymc-:rounded-md mymc-:px-1 mymc-:text-xs mymc-:font-medium mymc-:tabular-nums mymc-:select-none",
        "mymc-:peer-hover/menu-button:text-sidebar-accent-foreground mymc-:peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "mymc-:peer-data-[size=sm]/menu-button:top-1",
        "mymc-:peer-data-[size=default]/menu-button:top-1.5",
        "mymc-:peer-data-[size=lg]/menu-button:top-2.5",
        "mymc-:group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("mymc-:flex mymc-:h-8 mymc-:items-center mymc-:gap-2 mymc-:rounded-md mymc-:px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="mymc-:size-4 mymc-:rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="mymc-:h-4 mymc-:max-w-(--skeleton-width) mymc-:flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "mymc-:border-sidebar-border mymc-:mx-3.5 mymc-:flex mymc-:min-w-0 mymc-:translate-x-px mymc-:flex-col mymc-:gap-1 mymc-:border-l mymc-:px-2.5 mymc-:py-0.5",
        "mymc-:group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("mymc-:group/menu-sub-item mymc-:relative", className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "mymc-:text-sidebar-foreground mymc-:ring-sidebar-ring mymc-:hover:bg-sidebar-accent mymc-:hover:text-sidebar-accent-foreground mymc-:active:bg-sidebar-accent mymc-:active:text-sidebar-accent-foreground mymc-:[&>svg]:text-sidebar-accent-foreground mymc-:flex mymc-:h-7 mymc-:min-w-0 mymc-:-translate-x-px mymc-:items-center mymc-:gap-2 mymc-:overflow-hidden mymc-:rounded-md mymc-:px-2 mymc-:outline-hidden mymc-:focus-visible:ring-2 mymc-:disabled:pointer-events-none mymc-:disabled:opacity-50 mymc-:aria-disabled:pointer-events-none mymc-:aria-disabled:opacity-50 mymc-:[&>span:last-child]:truncate mymc-:[&>svg]:size-4 mymc-:[&>svg]:shrink-0",
        "mymc-:data-[active=true]:bg-sidebar-accent mymc-:data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "mymc-:text-xs",
        size === "md" && "mymc-:text-sm",
        "mymc-:group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
