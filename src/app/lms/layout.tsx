import AppLayout, { NavItem } from "@/components/AppLayout";
import { BookOpen, Video, FileCheck, Trophy, LayoutDashboard } from "lucide-react";

export default function LmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Back to Dashboard", href: "/dashboard", active: false },
    { icon: <BookOpen className="w-5 h-5" />, label: "Course Catalog", href: "/lms", active: true },
    { icon: <Video className="w-5 h-5" />, label: "My Learning", href: "/lms/my-learning" },
    { icon: <FileCheck className="w-5 h-5" />, label: "Assignments", href: "/lms/assignments" },
    { icon: <Trophy className="w-5 h-5" />, label: "Certificates", href: "/lms/certificates" },
  ];

  return <AppLayout navItems={navItems}>{children}</AppLayout>;
}
