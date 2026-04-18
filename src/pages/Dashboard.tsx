import { contextItems, sampleChat } from "@/lib/mockData";
import { ContextCard } from "@/components/ContextCard";
import { typeMeta } from "@/lib/typeMeta";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const pinned = contextItems.filter((i) => i.pinned);
  const recent = contextItems.slice(0, 4);

  const counts = Object.keys(typeMeta).map((key) => {
    const k = key as keyof typeof typeMeta;
    return {
      type: k,
      count: contextItems.filter((i) => i.type === k).length,
      ...typeMeta[k],
    };
  });

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-12 animate-fade-in">
      {/* Hero */}
      <header className="mb-10">
        <p className="text-sm text-muted-foreground mb-2 font-mono">Friday, good morning</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mb-3">
          Your twin learned <span className="text-primary italic">7 new things</span> this week.
        </h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          A quiet system that listens, remembers, and speaks like you. Add context, then talk to your twin like a second mind.
        </p>
      </header>

      {/* Quick ask */}
      <Link
        to="/chat"
        className="block paper-card p-5 mb-10 group hover:shadow-warm transition-all bg-gradient-paper"
      >
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-gradient-clay flex items-center justify-center shrink-0 shadow-warm">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-lg font-medium">Ask your twin anything</p>
            <p className="text-sm text-muted-foreground">Draft a reply, summarize a thread, remember something for me…</p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </Link>

      {/* Stats grid */}
      <section className="mb-12">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-xl font-semibold">Context map</h2>
          <Link to="/context" className="text-xs text-primary hover:underline font-medium">Browse all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {counts.map(({ type, count, label, icon: Icon, colorClass, bgClass }) => (
            <div key={type} className="paper-card p-4">
              <div className={`flex h-8 w-8 items-center justify-center rounded ${bgClass} ${colorClass} mb-3`}>
                <Icon className="h-4 w-4" />
              </div>
              <p className="font-display text-2xl font-semibold leading-none">{count}</p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two columns */}
      <div className="grid lg:grid-cols-2 gap-8">
        <section>
          <h2 className="font-display text-xl font-semibold mb-4">Pinned</h2>
          <div className="space-y-3">
            {pinned.map((item) => (
              <ContextCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="font-display text-xl font-semibold">Recent twin activity</h2>
          </div>
          <div className="paper-card p-5 space-y-4">
            {sampleChat.slice(0, 4).map((msg) => (
              <div key={msg.id} className="flex gap-3 text-sm">
                <span className={`font-mono text-[10px] mt-0.5 shrink-0 ${msg.role === "twin" ? "text-primary" : "text-muted-foreground"}`}>
                  {msg.role === "twin" ? "TWIN" : "YOU "}
                </span>
                <p className={msg.role === "twin" ? "text-foreground" : "text-muted-foreground"}>
                  {msg.content}
                </p>
              </div>
            ))}
            <Link to="/chat" className="text-xs text-primary hover:underline font-medium block pt-2 border-t border-border">
              Continue conversation →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
