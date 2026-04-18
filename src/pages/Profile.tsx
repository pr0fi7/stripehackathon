import { profile } from "@/lib/mockData";
import { Quote, Target, Heart, Globe } from "lucide-react";

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10 py-8 md:py-12 animate-fade-in">
      {/* Hero */}
      <header className="mb-12 flex items-start gap-6 flex-wrap">
        <div className="h-24 w-24 rounded-full bg-gradient-clay flex items-center justify-center shadow-warm text-primary-foreground font-display text-3xl font-semibold shrink-0">
          AR
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-4xl font-semibold tracking-tight mb-1">{profile.name}</h1>
          <p className="text-lg text-muted-foreground italic font-display mb-3">{profile.tagline}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
            <span>{profile.pronouns}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {profile.timezones.join(" / ")}</span>
          </div>
        </div>
      </header>

      {/* Bio */}
      <section className="mb-10 paper-card p-6 bg-gradient-paper">
        <p className="text-[10px] font-mono uppercase tracking-wider text-primary mb-3">Bio</p>
        <p className="font-display text-xl leading-relaxed text-foreground/90">{profile.bio}</p>
      </section>

      {/* Two columns */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <section className="paper-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="h-4 w-4 text-type-social" />
            <h2 className="font-display text-lg font-semibold">Values</h2>
          </div>
          <ul className="space-y-2">
            {profile.values.map((v) => (
              <li key={v} className="flex items-start gap-2 text-sm">
                <span className="text-primary mt-1">·</span>
                <span className="text-foreground/90 leading-relaxed">{v}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="paper-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-4 w-4 text-type-calendar" />
            <h2 className="font-display text-lg font-semibold">Goals</h2>
          </div>
          <ul className="space-y-2">
            {profile.goals.map((g) => (
              <li key={g} className="flex items-start gap-2 text-sm">
                <span className="text-primary mt-1">·</span>
                <span className="text-foreground/90 leading-relaxed">{g}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Writing samples */}
      <section className="paper-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Quote className="h-4 w-4 text-primary" />
          <h2 className="font-display text-lg font-semibold">Writing voice</h2>
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground ml-auto">Used by twin</span>
        </div>
        <div className="space-y-4">
          {profile.writingSamples.map((s, i) => (
            <blockquote
              key={i}
              className="border-l-2 border-primary pl-4 font-display text-lg italic text-foreground/85 leading-relaxed"
            >
              "{s}"
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Profile;
