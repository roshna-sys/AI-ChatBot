"use client";

interface ChatMessageProps {
  message: {
    role: "user" | "assistant";
    content: string;
  };
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: JSX.Element[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith("# ")) {
        elements.push(
          <h1 key={i} className="mb-3 mt-4 text-lg font-bold text-foreground">
            {line.replace("# ", "")}
          </h1>
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2 key={i} className="mb-2 mt-3 text-base font-semibold text-foreground">
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        elements.push(
          <li key={i} className="ml-4 text-sm text-foreground">
            {line.substring(2)}
          </li>
        );
      } else if (line.trim() === "") {
        elements.push(<div key={i} className="h-2" />);
      } else {
        elements.push(
          <p key={i} className="text-sm leading-relaxed text-foreground">
            {line}
          </p>
        );
      }
    }

    return elements;
  };

  return (
    <div className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[75%] rounded-lg px-5 py-4 ${
          isAssistant
            ? "bg-card text-card-foreground border border-border"
            : "bg-primary text-primary-foreground"
        }`}
      >
        <div className="space-y-1">{renderContent(message.content || "")}</div>
      </div>
    </div>
  );
}
