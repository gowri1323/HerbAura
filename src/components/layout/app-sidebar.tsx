'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, Bell, Leaf, Mic, Settings, LifeBuoy } from 'lucide-react';
import { HerbAuraLogo, BowlIcon } from '@/components/icons';
import { Button } from '../ui/button';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: Leaf },
  { path: '/recipe-builder', label: 'Recipe Builder', icon: BowlIcon },
  { path: '/food-guide', label: 'Food Guide', icon: Mic },
  { path: '/rewards', label: 'Rewards', icon: Award },
  { path: '/notifications', label: 'Notifications', icon: Bell },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-2">
          <HerbAuraLogo className="h-8 w-8 text-primary" />
          <h2 className="font-headline text-2xl text-foreground">HerbAura</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.path}>
              <Link href={item.path} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.path}
                  tooltip={{
                    children: item.label,
                    className: 'font-body',
                  }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
            <LifeBuoy />
            <span>Support</span>
         </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
