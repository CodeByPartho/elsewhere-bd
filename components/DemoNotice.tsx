import { demoMode } from "@/lib/content";

type DemoNoticeProps = {
  message?: string;
  compact?: boolean;
};

export default function DemoNotice({ message, compact = false }: DemoNoticeProps) {
  if (!demoMode.enabled) return null;

  return (
    <div
      className={compact ? "demo-notice demo-notice--compact" : "demo-notice"}
      role="note"
    >
      <span className="demo-badge">Demo</span>
      <span>{message ?? demoMode.label}</span>
    </div>
  );
}
