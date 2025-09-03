import { auth } from "@/lib/auth";
import { AppSidebar } from "@components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
} from "@components/ui/sidebar"
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { toast } from "sonner";

export default async function Page({children}: Readonly<{
	children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
  })
  
  if(!session) {
    toast.error('You must be logged in to access the dashboard')
    redirect('/login')
  }
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" user={session.user} />
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
