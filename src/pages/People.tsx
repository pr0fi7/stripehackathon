import { people } from "@/lib/mockData";
import { Plus, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const People = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-12 animate-fade-in">
      <header className="mb-8 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight mb-2">People</h1>
          <p className="text-muted-foreground max-w-xl">
            Who's in your life, and how you sound when you talk to them. Your twin adapts its tone per person.
          </p>
        </div>
        <Button className="bg-gradient-clay hover:opacity-90 shadow-warm">
          <Plus className="h-4 w-4 mr-1.5" />
          Add person
        </Button>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {people.map((person) => (
          <div key={person.id} className="paper-card p-5 hover:shadow-lift transition-all">
            <div className="flex items-start gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-gradient-clay flex items-center justify-center shrink-0 shadow-warm text-primary-foreground font-semibold">
                {person.initials}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-lg font-semibold leading-tight">{person.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{person.relationship}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">Tone with them</p>
                <p className="italic text-foreground/90 leading-relaxed">{person.tone}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">Notes</p>
                <p className="text-muted-foreground leading-relaxed">{person.notes}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Last: {person.lastInteraction}</span>
              <button className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                <MessagesSquare className="h-3 w-3" />
                Draft a message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default People;
