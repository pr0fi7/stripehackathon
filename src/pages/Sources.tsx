import { sources } from "@/lib/mockData";
import { Check, Plus, MessagesSquare, AtSign, Calendar, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const categoryMeta = {
  messaging: { label: "Messaging", icon: MessagesSquare },
  social: { label: "Social", icon: AtSign },
  calendar: { label: "Calendar", icon: Calendar },
  files: { label: "Files & notes", icon: FileText },
};

const Sources = () => {
  const grouped = (Object.keys(categoryMeta) as Array<keyof typeof categoryMeta>).map((cat) => ({
    category: cat,
    ...categoryMeta[cat],
    items: sources.filter((s) => s.category === cat),
  }));

  const connectedCount = sources.filter((s) => s.status === "connected").length;

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-8 md:py-12 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-semibold tracking-tight mb-2">Sources</h1>
        <p className="text-muted-foreground max-w-2xl">
          Where your context comes from. {connectedCount} sources connected, feeding {sources.reduce((acc, s) => acc + (s.itemCount ?? 0), 0)} items.
        </p>
      </header>

      <div className="space-y-10">
        {grouped.map(({ category, label, icon: CatIcon, items }) => (
          <section key={category}>
            <div className="flex items-center gap-2 mb-4">
              <CatIcon className="h-4 w-4 text-primary" />
              <h2 className="font-display text-xl font-semibold">{label}</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              {items.map((source) => {
                const isConnected = source.status === "connected";
                return (
                  <div
                    key={source.id}
                    className={`paper-card p-4 flex items-start justify-between gap-3 transition-all ${
                      isConnected ? "" : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-semibold">{source.name}</h3>
                        {isConnected && (
                          <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-type-calendar/10 text-type-calendar font-medium">
                            <Check className="h-2.5 w-2.5" />
                            Live
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{source.description}</p>
                      {isConnected && (
                        <p className="text-[10px] font-mono text-muted-foreground">
                          {source.itemCount} items · synced {source.lastSync}
                        </p>
                      )}
                    </div>
                    {isConnected ? (
                      <Button variant="ghost" size="sm" className="text-xs">Manage</Button>
                    ) : (
                      <Button size="sm" variant="outline" className="text-xs">
                        <Plus className="h-3 w-3 mr-1" />
                        Connect
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Sources;
