import {
  BarChart3,
  Bot,
  Code2,
  Database,
  Eye,
  FileText,
  MessageSquareText,
  Mic,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/site";

const icons = {
  code: Code2,
  palette: Palette,
  bot: Bot,
  workflow: Workflow,
  chart: BarChart3,
  shield: ShieldCheck,
  rocket: Rocket,
  search: Search,
  smartphone: Smartphone,
  database: Database,
  sparkles: Sparkles,
  message: MessageSquareText,
  file: FileText,
  eye: Eye,
  mic: Mic,
  target: Target,
} satisfies Record<IconName, React.ComponentType<LucideProps>>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
