import { Switch } from "@/components/ui/switch";

const Settings = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-8 md:py-12 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-semibold tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground">Tune how your twin behaves. Everything is local until you say otherwise.</p>
      </header>

      <section className="paper-card p-6 mb-6">
        <h2 className="font-display text-lg font-semibold mb-4">Persona</h2>
        <div className="space-y-5">
          <SliderRow label="Formality" left="Casual" right="Polished" value={30} />
          <SliderRow label="Length" left="Terse" right="Verbose" value={20} />
          <SliderRow label="Warmth" left="Reserved" right="Affectionate" value={70} />
          <SliderRow label="Honesty filter" left="Diplomatic" right="Brutal" value={60} />
        </div>
      </section>

      <section className="paper-card p-6 mb-6">
        <h2 className="font-display text-lg font-semibold mb-4">Model</h2>
        <div className="space-y-3">
          {["google/gemini-3-flash-preview", "openai/gpt-5", "google/gemini-2.5-pro"].map((m, i) => (
            <label key={m} className="flex items-center gap-3 p-3 rounded-md border border-border hover:border-primary/40 cursor-pointer transition">
              <input type="radio" name="model" defaultChecked={i === 0} className="accent-primary" />
              <div className="flex-1">
                <p className="text-sm font-mono">{m}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {i === 0 ? "Fast, balanced — recommended default" : i === 1 ? "Top reasoning, slower" : "Big context, multimodal"}
                </p>
              </div>
            </label>
          ))}
        </div>
      </section>

      <section className="paper-card p-6">
        <h2 className="font-display text-lg font-semibold mb-4">Privacy</h2>
        <div className="space-y-4">
          <ToggleRow label="Show citations in replies" desc="See which context items the twin used." defaultOn />
          <ToggleRow label="Private conversations" desc="Therapy notes and journal entries are never used in drafts to others." defaultOn />
          <ToggleRow label="Allow learning from new chats" desc="The twin updates its model of you as you talk." defaultOn />
          <ToggleRow label="Cloud sync" desc="Off — everything stays local in this mock." />
        </div>
      </section>
    </div>
  );
};

function SliderRow({ label, left, right, value }: { label: string; left: string; right: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-[10px] font-mono text-muted-foreground">{value}%</span>
      </div>
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
        <div className="absolute inset-y-0 left-0 bg-gradient-clay rounded-full" style={{ width: `${value}%` }} />
      </div>
      <div className="flex items-center justify-between mt-1.5 text-[10px] font-mono text-muted-foreground">
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, defaultOn = false }: { label: string; desc: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
      </div>
      <Switch defaultChecked={defaultOn} />
    </div>
  );
}

export default Settings;
