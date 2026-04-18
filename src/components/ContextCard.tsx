import { ContextItem } from "@/lib/mockData";
import { typeMeta } from "@/lib/typeMeta";
import { Pin } from "lucide-react";

interface Props {
  item: ContextItem;
  onClick?: () => void;
  compact?: boolean;
}

export function ContextCard({ item, onClick, compact = false }: Props) {
  const meta = typeMeta[item.type];
  const Icon = meta.icon;

  return (
    <button
      onClick={onClick}
      className="group text-left w-full paper-card p-4 hover:shadow-lift hover:-translate-y-0.5 transition-all duration-200 animate-fade-in"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className={`flex items-center gap-2 ${meta.colorClass}`}>
          <div className={`flex h-6 w-6 items-center justify-center rounded ${meta.bgClass}`}>
            <Icon className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-medium uppercase tracking-wider">{meta.label}</span>
        </div>
        {item.pinned && <Pin className="h-3 w-3 text-primary fill-primary/20" />}
      </div>

      <h3 className="font-display text-base font-semibold text-foreground leading-snug mb-1.5">
        {item.title}
      </h3>

      {!compact && (
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-3">
          {item.preview}
        </p>
      )}

      <div className="flex items-center justify-between gap-2 mt-auto">
        <div className="flex flex-wrap gap-1">
          {item.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono">
              {tag}
            </span>
          ))}
        </div>
        <span className="text-[10px] text-muted-foreground/70 shrink-0">
          {item.source} · {item.updatedAt}
        </span>
      </div>
    </button>
  );
}
