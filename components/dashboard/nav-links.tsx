'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboard, Users, Settings, PowerIcon, BotMessageSquare } from "lucide-react"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/logos/logo'
import { useRouter } from "next/navigation";

const menuItems = [
  {
    label: "Main",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Users", href: "/users", icon: Users },
      { title: "Chat", href: "/dashboard/chat", icon: BotMessageSquare },
    ],
  },
  {
    label: "Settings",
    items: [
      { title: "Settings", href: "/settings", icon: Settings },
    ],
  },
]

export default function NavLinks() {
  const pathname = usePathname();

  const router = useRouter();
  const handleLogout = async () => {

    await fetch('/api/auth/logout', {
      method: 'POST',
    });
  
    router.replace('/login');
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          className="mb-2 flex h-20 items-end justify-start rounded-md bg-primary p-4"
          href="/"
        >
          <div className="w-32 text-white md:w-40">
            <Logo /> Kavexa
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>

            {group.items.map((item) => {
              const isActive = pathname === item.href

              return (
                <SidebarMenu className="mb-2" key={item.title}>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link href={item.href} >
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              )
            })}
          </SidebarGroup>
        ))}
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>

          <button onClick={handleLogout} className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md p-3 text-sm font-medium hover:text-primary md:flex-none md:justify-start md:p-2 md:px-3 cursor-pointer transition-all delay-150 duration-300 ease-in-out">
            <PowerIcon className="mr-2 h-4 w-4"  />
            <div className="hidden md:block">Sign Out</div>
          </button>
      </SidebarFooter>
    </Sidebar>
  );
}
