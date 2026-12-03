import { LayoutDashboard, BookOpen, Users, FileText, LogOut, ShieldCheck, Mail } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/hooks/useAuth";
import { useSuperAdmin } from "@/hooks/useSuperAdmin";
import { Wordmark } from "@/components/Wordmark";
import { useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const navItems = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Workshops", url: "/admin/workshops", icon: BookOpen },
  { title: "Students", url: "/admin/students", icon: Users },
  { title: "Contact Messages", url: "/admin/messages", icon: Mail },
  { title: "Site Content", url: "/admin/content", icon: FileText },
];

const ownerItem = { title: "Owner Area", url: "/admin/super", icon: ShieldCheck };

export const AdminSidebar = () => {
  const { signOut } = useAuth();
  const { isSuperAdmin } = useSuperAdmin();
  const navigate = useNavigate();

  const items = isSuperAdmin ? [...navItems, ownerItem] : navItems;

  return (
    <Sidebar>
      <SidebarContent>
        <div className="px-4 py-4">
          <Wordmark
            className="font-serif text-lg font-bold text-sidebar-foreground"
            accentClassName="text-sidebar-primary"
          />
          <p className="text-xs text-sidebar-foreground/50 mt-1">Admin Dashboard</p>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/admin"}
                      className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-sidebar-foreground/60 hover:text-sidebar-foreground"
          onClick={() => { signOut(); navigate("/"); }}
        >
          <LogOut className="h-4 w-4 mr-2" /> Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};
