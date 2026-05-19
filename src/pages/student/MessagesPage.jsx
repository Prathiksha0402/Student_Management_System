import { useState } from "react";
import { Send } from "lucide-react";

const thread = [
  { from: "trainer", text: "Please submit your API assignment by Friday.", time: "10:30 AM" },
  { from: "student", text: "Sure ma'am, I will submit tomorrow.", time: "10:45 AM" },
  { from: "trainer", text: "Great. Reach out if you need help with MongoDB.", time: "10:46 AM" },
];

export default function MessagesPage() {
  const [message, setMessage] = useState("");

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Messages</h1>
        <p className="text-slate-500">Chat with your trainer</p>
      </div>

      <div className="flex h-[480px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-brand-50 px-4 py-3">
          <p className="font-semibold text-slate-800">Priya Nair (Trainer)</p>
          <p className="text-xs text-slate-500">MERN Stack Batch A</p>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {thread.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                m.from === "student"
                  ? "ml-auto bg-brand-600 text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <p>{m.text}</p>
              <p
                className={`mt-1 text-[10px] ${m.from === "student" ? "text-brand-200" : "text-slate-500"}`}
              >
                {m.time}
              </p>
            </div>
          ))}
        </div>
        <form
          className="flex gap-2 border-t border-slate-100 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("");
          }}
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-xl bg-brand-600 p-2.5 text-white hover:bg-brand-700"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
