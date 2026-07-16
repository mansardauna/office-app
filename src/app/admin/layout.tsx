import AppLayout, { NavItem } from "@/components/AppLayout";
import { LayoutDashboard, Users, Building, Puzzle, Database, Settings } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Overview", href: "/admin", active: true },
    { icon: <Users className="w-5 h-5" />, label: "Users", href: "/admin/users" },
    { icon: <Building className="w-5 h-5" />, label: "Departments", href: "/admin/departments" },
    { icon: <Settings className="w-5 h-5" />, label: "System Settings", href: "/admin/settings" },
    { icon: <Database className="w-5 h-5" />, label: "System Logs", href: "#" },
  ];

  return <AppLayout navItems={navItems} userInitials="AD">{children}</AppLayout>;
}
