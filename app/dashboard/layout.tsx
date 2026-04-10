import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/app-sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="px-4 py-2">
          <SidebarTrigger className="cursor-pointer"/>
        </div>
        <div>
          {children}
        </div>
      </main>
    </SidebarProvider>
  )
}