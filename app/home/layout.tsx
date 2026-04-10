import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/home/app-sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="px-4 py-2">
          <SidebarTrigger className="cursor-pointer"/>
        </div>
        <div className="mx-auto max-w-7xl grow p-6 md:overflow-y-auto md:p-12">
          {children}
        </div>
      </main>
    </SidebarProvider>
  )
}