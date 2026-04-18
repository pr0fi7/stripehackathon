import { ContextType } from "@/lib/mockData";
import { MessagesSquare, UserCircle, Users, AtSign, Calendar, FileText, LucideIcon } from "lucide-react";

interface Meta {
  label: string;
  icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

export const typeMeta: Record<ContextType, Meta> = {
  conversation: { label: "Conversation", icon: MessagesSquare, colorClass: "text-type-conversation", bgClass: "bg-type-conversation/10" },
  about: { label: "About Me", icon: UserCircle, colorClass: "text-type-about", bgClass: "bg-type-about/10" },
  people: { label: "Person", icon: Users, colorClass: "text-type-people", bgClass: "bg-type-people/10" },
  social: { label: "Social", icon: AtSign, colorClass: "text-type-social", bgClass: "bg-type-social/10" },
  calendar: { label: "Calendar", icon: Calendar, colorClass: "text-type-calendar", bgClass: "bg-type-calendar/10" },
  files: { label: "File", icon: FileText, colorClass: "text-type-files", bgClass: "bg-type-files/10" },
};
