
import { useState, useRef, useEffect } from "react";

const API_URL = "http://127.0.0.1:5000/chat";

const suggestions = [
  "Tell me about Ajai",
  "What are his technical skills?",
  "Explain SovereignAI",
  "What internships has he completed?",
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! 👋 I'm AJAI AI. Ask me about Ajai's skills, projects, education or experience!",
    },
  ]);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      alert("Speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;

    speech.onstart = () => setSpeaking(true);
    speech.onend = () => setSpeaking(false);
    speech.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(speech);
  }

  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported. Try Chrome or Edge.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  }

  async function sendMessage(event, customQuestion) {
    event?.preventDefault();

    const text = (customQuestion || question).trim();

    if (!text || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply || "I couldn't generate a response.",
        },
      ]);
    } catch (error) {
      console.error("AJAI AI Error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "I'm unable to connect to my AI server right now. Please check that the Flask backend is running and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {open && (
        <div className="mb-4 flex h-[min(590px,calc(100vh-120px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-[#17191e] p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-xl">
                ✦
              </div>

              <div>
                <h3 className="font-bold">AJAI AI</h3>
                <p className="mt-1 text-xs text-gray-300">
                  {loading
                    ? "Thinking..."
                    : "Your AI Portfolio Assistant"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="text-2xl text-gray-300 hover:text-white"
              aria-label="Close assistant"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#f8f8f8] p-4">
            <div className="text-center text-xs text-gray-400">
              ASK ME ABOUT AJAI'S PORTFOLIO
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-[#17191e] text-white"
                      : "rounded-bl-sm border border-gray-100 bg-white text-gray-700 shadow-sm"
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {message.text}
                  </div>

                  {message.role === "assistant" && (
                    <button
                      onClick={() => speakText(message.text)}
                      className="mt-2 text-xs font-semibold text-orange-500 hover:text-orange-700"
                    >
                      🔊 Read aloud
                    </button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                  ANI is thinking...
                  <span className="ml-2 animate-pulse">● ● ●</span>
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="space-y-2 pt-2">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(null, item)}
                    disabled={loading}
                    className="block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-xs font-medium text-gray-600 transition hover:border-orange-300 hover:bg-orange-50"
                  >
                    {item} ↗
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-gray-100 bg-white p-3"
          >
            <button
              type="button"
              onClick={startVoiceInput}
              disabled={loading}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg transition ${
                listening
                  ? "animate-pulse bg-red-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-orange-100"
              }`}
              aria-label="Voice input"
              title="Speak your question"
            >
              🎙️
            </button>

            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={
                listening ? "Listening..." : "Ask about Ajai..."
              }
              disabled={loading}
              className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-300"
            />

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xl font-bold text-white transition hover:bg-orange-600 disabled:opacity-40"
              aria-label="Send message"
            >
              ↑
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <div className="flex justify-end">
        <button
          onClick={() => setOpen(!open)}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-[#17191e] text-3xl text-white shadow-xl ring-4 ring-orange-100 transition hover:scale-110 hover:bg-orange-500"
          aria-label="Open AJAI AI"
        >
          {open ? "×" : "✦"}
        </button>
      </div>
    </div>
  );
}
