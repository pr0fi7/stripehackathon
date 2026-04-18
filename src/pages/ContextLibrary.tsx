import { useState } from "react";
import { contextItems, ContextType } from "@/lib/mockData";
import { ContextCard } from "@/components/ContextCard";
import { typeMeta } from "@/lib/typeMeta";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const filters: Array<ContextType | "all"> = ["all", "conversation", "about", "people", "social", "calendar", "files"];

const ContextLibrary = () => {
  const [filter, setFilter] = useState<ContextType | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = contextItems.filter((item) => {
    const matchesFilter = filter === "all" || item.type === filter;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.preview.toLowerCase().includes(query.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-12 animate-fade-in">
      <header className="mb-8 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight mb-2">Library</h1>
          <p className="text-muted-foreground">
            Everything your twin knows — {contextItems.length} items, growing.
          </p>
        </div>
        <Button className="bg-gradient-clay hover:opacity-90 shadow-warm">
          <Plus className="h-4 w-4 mr-1.5" />
          Add context
        </Button>
      </header>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search across all your context…"
          className="w-full pl-10 pr-4 py-3 paper-card bg-card outline-none text-sm placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {/* Type filter pills */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 -mx-1 px-1">
        {filters.map((f) => {
          const isActive = filter === f;
          const meta = f === "all" ? null : typeMeta[f];
          const count = f === "all" ? contextItems.length : contextItems.filter((i) => i.type === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap transition-all ${
                isActive
                  ? "bg-foreground text-background shadow-paper"
                  : "bg-card border border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              {meta && <meta.icon className={`h-3.5 w-3.5 ${isActive ? "" : meta.colorClass}`} />}
              <span className="capitalize">{f === "all" ? "All" : meta?.label}</span>
              <span className={`text-[10px] font-mono ${isActive ? "opacity-70" : "opacity-60"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="paper-card p-12 text-center">
          <p className="font-display text-lg mb-1">Nothing here yet</p>
          <p className="text-sm text-muted-foreground">Try a different filter or add new context.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <ContextCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ContextLibrary;
