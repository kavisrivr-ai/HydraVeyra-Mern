
import { useEffect, useRef, useState } from "react";
import api from "../services/api";

function AIChatBot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I am HydraVeyra AI. Ask me anything about river health, water quality, pH, turbidity, or your water samples."
    }
  ]);

  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, isLoading]);

  const sendQuestion = async (event) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) return;

    setMessages((current) => [
      ...current,
      { role: "user", text: trimmedQuestion }
    ]);

    setQuestion("");
    setIsLoading(true);

    try {
      const response = await api.post("/ai/ask", {
        question: trimmedQuestion
      });

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: response.data.answer || "I could not generate a response."
        }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            error.response?.data?.message ||
            "Unable to connect to HydraVeyra AI. Please try again."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[600px] w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 text-xl">
          🤖
        </div>

        <div>
          <h2 className="font-semibold text-slate-800">
            HydraVeyra AI Assistant
          </h2>
          <p className="text-xs text-green-600">
            AI-powered water quality assistant
          </p>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-4 py-3 text-sm ${
                message.role === "user"
                  ? "bg-cyan-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
              HydraVeyra AI is thinking...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={sendQuestion}
        className="flex gap-2 border-t border-slate-200 bg-white p-4"
      >
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask about water quality, rivers, pH..."
          aria-label="Your question"
          disabled={isLoading}
          className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
        />

        <button
          type="submit"
          disabled={isLoading || !question.trim()}
          className="rounded-lg bg-cyan-600 px-5 text-sm font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default AIChatBot;
