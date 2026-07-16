import AppLayout, { NavItem } from "@/components/AppLayout";
import { LayoutDashboard, Users, CheckSquare, BarChart, Calendar } from "lucide-react";

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Overview", href: "/manager", active: true },
    { icon: <Users className="w-5 h-5" />, label: "My Team", href: "/manager/team" },
    { icon: <CheckSquare className="w-5 h-5" />, label: "Approvals", href: "/manager/approvals" },
    { icon: <BarChart className="w-5 h-5" />, label: "Analytics", href: "/manager/analytics" },
    { icon: <Calendar className="w-5 h-5" />, label: "Meetings", href: "#" },
  ];

  return <AppLayout navItems={navItems} userInitials="SM">{children}</AppLayout>;
}
