import AppLayout, { NavItem } from "@/components/AppLayout";
import { LayoutDashboard, FolderKanban, CheckSquare, MessageSquare, BookOpen } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", href: "/dashboard", active: true },
    { icon: <MessageSquare className="w-5 h-5" />, label: "Chat & Channels", href: "/dashboard/chat" },
    { icon: <FolderKanban className="w-5 h-5" />, label: "Projects", href: "/dashboard/projects" },
    { icon: <CheckSquare className="w-5 h-5" />, label: "Tasks", href: "/dashboard/tasks" },
    { icon: <BookOpen className="w-5 h-5" />, label: "Learning Center", href: "/lms" },
  ];

  return <AppLayout navItems={navItems}>{children}</AppLayout>;
}
