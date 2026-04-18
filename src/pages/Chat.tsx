import { useState } from "react";
import { sampleChat, contextItems, ChatMessage } from "@/lib/mockData";
import { typeMeta } from "@/lib/typeMeta";
import { Send, Sparkles, BookOpen, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Chat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChat);
  const [input, setInput] = useState("");
  const [showInspector, setShowInspector] = useState(true);

  const lastTwin = [...messages].reverse().find((m) => m.role === "twin");
  const cited = lastTwin?.citations
    ? contextItems.filter((c) => lastTwin.citations!.includes(c.id))
    : contextItems.slice(0, 3);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: `u${Date.now()}`, role: "user", content: input, timestamp: "now" };
    const twinMsg: ChatMessage = {
      id: `t${Date.now()}`,
      role: "twin",
      content: "I'd say something here in your voice — short, honest, a little dry. (This is a UI mock; wire me up to Lovable AI to make me real.)",
      citations: ["c2", "c11"],
      timestamp: "now",
    };
    setMessages([...messages, userMsg, twinMsg]);
    setInput("");
  };

  return (
    <div className="flex h-[calc(100vh-3rem)]">
      {/* Context Inspector — left rail */}
      <aside
        className={`${
          showInspector ? "w-80" : "w-0"
        } border-r border-border bg-gradient-warm overflow-hidden transition-all duration-300 shrink-0`}
      >
        <div className="w-80 h-full flex flex-col">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <h2 className="font-display text-sm font-semibold">What your twin sees</h2>
            </div>
            <button
              onClick={() => setShowInspector(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <p className="text-xs text-muted-foreground italic mb-2">
              Context referenced in the last reply:
            </p>
            {cited.map((item) => {
              const meta = typeMeta[item.type];
              const Icon = meta.icon;
              return (
                <div key={item.id} className="paper-card p-3 animate-fade-in">
                  <div className={`flex items-center gap-1.5 mb-1.5 ${meta.colorClass}`}>
                    <Icon className="h-3 w-3" />
                    <span className="text-[10px] font-medium uppercase tracking-wider">{meta.label}</span>
                  </div>
                  <p className="text-sm font-medium mb-1">{item.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{item.preview}</p>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Chat */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-6 py-4 border-b border-border flex items-center gap-3">
          {!showInspector && (
            <button
              onClick={() => setShowInspector(true)}
              className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
            >
              <BookOpen className="h-4 w-4" />
            </button>
          )}
          <div className="h-8 w-8 rounded-full bg-gradient-clay flex items-center justify-center shadow-warm">
            <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-display font-semibold leading-none">Your twin</p>
            <p className="text-xs text-muted-foreground mt-0.5">grounded in 156 context items</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="max-w-2xl mx-auto space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className="animate-fade-in">
                {msg.role === "user" ? (
                  <div className="flex justify-end">
                    <div className="max-w-[80%] bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-2.5 shadow-warm">
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <div className="h-7 w-7 shrink-0 rounded-full bg-gradient-clay flex items-center justify-center mt-0.5">
                      <Sparkles className="h-3 w-3 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-foreground leading-relaxed">{msg.content}</p>
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {msg.citations.map((cid) => {
                            const item = contextItems.find((c) => c.id === cid);
                            if (!item) return null;
                            const meta = typeMeta[item.type];
                            return (
                              <span
                                key={cid}
                                className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full ${meta.bgClass} ${meta.colorClass} font-medium`}
                              >
                                <meta.icon className="h-2.5 w-2.5" />
                                {item.title}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="max-w-2xl mx-auto">
            <div className="paper-card flex items-end gap-2 p-2 focus-within:ring-2 focus-within:ring-primary/30 transition">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder="Ask your twin… (Enter to send, Shift+Enter for newline)"
                rows={1}
                className="flex-1 bg-transparent resize-none outline-none px-3 py-2 text-sm placeholder:text-muted-foreground max-h-32"
              />
              <Button onClick={send} size="sm" className="bg-gradient-clay hover:opacity-90 shadow-warm">
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground/70 text-center mt-2 font-mono">
              Mock UI — connect Lovable Cloud + AI to make replies real
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
