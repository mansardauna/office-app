import AppLayout, { NavItem } from "@/components/AppLayout";
import { LayoutDashboard, Users, Building, Puzzle, Database } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Platform Overview", href: "/admin", active: true },
    { icon: <Users className="w-5 h-5" />, label: "User Management", href: "#" },
    { icon: <Building className="w-5 h-5" />, label: "Departments", href: "#" },
    { icon: <Puzzle className="w-5 h-5" />, label: "Integrations", href: "#" },
    { icon: <Database className="w-5 h-5" />, label: "System Logs", href: "#" },
  ];

  return <AppLayout navItems={navItems} userInitials="AD">{children}</AppLayout>;
}
