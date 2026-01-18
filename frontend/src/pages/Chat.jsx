import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

export default function Chat() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  const isValidProjectId =
    projectId && projectId !== "projectId" && projectId.length === 24;

  /* 🔹 Guard: chat must have projectId */
  if (!isValidProjectId) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-600">
        <p>Please create a project first.</p>
        <button
          onClick={() => navigate("/projects")}
          className="mt-4 bg-black text-white px-4 py-2 rounded"
        >
          Go to Projects
        </button>
      </div>
    );
  }

  /* 🔹 Load chat history */
  useEffect(() => {
    let mounted = true;

    const loadHistory = async () => {
      try {
        const res = await API.get(`/chat/${projectId}`);
        if (mounted && Array.isArray(res.data)) {
          setMessages(res.data);
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load chat history"
        );
      } finally {
        if (mounted) setLoadingHistory(false);
      }
    };

    loadHistory();
    return () => (mounted = false);
  }, [projectId]);

  /* 🔹 Auto scroll */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const text = input;
    setInput("");

    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const res = await API.post("/chat", {
        projectId,
        message: text,
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: res.data.reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            err.response?.data?.message ||
            "AI service unavailable. Try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-black text-white px-6 py-4 text-lg font-semibold">
        Chat Agent
        <span className="ml-3 text-xs text-gray-400">
          ID: {projectId}
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {loadingHistory ? (
          [...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-10 bg-gray-300 rounded animate-pulse w-2/3"
            />
          ))
        ) : error ? (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded text-sm">
            {error}
          </div>
        ) : messages.length === 0 ? (
          <p className="text-gray-500 text-sm">
            Start a conversation with your agent 👋
          </p>
        ) : (
          messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] px-4 py-2 rounded-lg text-sm ${
                  m.role === "user"
                    ? "bg-black text-white rounded-br-none"
                    : "bg-white text-black rounded-bl-none shadow"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-2 rounded-lg text-sm shadow animate-pulse">
              Typing...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white p-4 flex gap-3">
        <input
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Type your message..."
          className="flex-1 border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-60"
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800 disabled:opacity-50 transition"
        >
          Send
        </button>

        {/* Dev Reset */}
        <button
          onClick={() => {
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = "/login";
          }}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Reset App (Dev)
        </button>
      </div>
    </div>
  );
}





