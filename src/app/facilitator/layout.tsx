import AppLayout, { NavItem } from "@/components/AppLayout";
import { LayoutDashboard, GraduationCap, ShieldAlert, FileText, Settings } from "lucide-react";

export default function FacilitatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Overview", href: "/facilitator", active: true },
    { icon: <GraduationCap className="w-5 h-5" />, label: "Cohorts", href: "/facilitator/cohorts" },
    { icon: <ShieldAlert className="w-5 h-5" />, label: "Issues Queue", href: "/facilitator/issues" },
    { icon: <FileText className="w-5 h-5" />, label: "Reports", href: "/facilitator/reports" },
  ];

  return <AppLayout navItems={navItems} userInitials="FC">{children}</AppLayout>;
}
