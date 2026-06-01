import React, { useState } from "react";
import "./App.css";
import logo from "./logo.jpeg";

interface Message {
  sender: "user" | "bot";
  text: string;
  time: string;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! I'm here to answer your questions about IIIT Trichy. What's on your mind?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");

  // Add new message
  const sendMessage = (text: string, sender: "user" | "bot" = "user") => {
    if (!text.trim()) return;

    const newMsg: Message = {
      sender,
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMsg]);

    // For now, bot replies with placeholder
    if (sender === "user") {
      setTimeout(() => {
        sendMessage("Thanks for your question! (Bot reply coming soon)", "bot");
      }, 800);
    }
  };

  // Handle send button
  const handleSend = () => {
    sendMessage(input, "user");
    setInput("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center p-4 border-b bg-gradient-to-r from-green-400 to-blue-500">
          <img
              src={logo}
              alt="College Logo"
              className="h-12 w-12 object-contain rounded-full mr-3"
            />
          <div>
            <h1 className="text-lg font-bold text-white">
              Indian Institute of Information Technology Trichy
            </h1>
            <p className="text-sm text-white">Virtual Assistant</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="p-4 h-96 overflow-y-auto bg-gray-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-4 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
              <div
                className={`inline-block p-3 rounded-xl shadow ${
                  msg.sender === "user" ? "bg-blue-500 text-white" : "bg-white"
                }`}
              >
                {msg.text}
              </div>
              <p className="text-xs text-gray-400 mt-1">{msg.time}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-white">
          <h2 className="text-gray-600 font-semibold mb-2">Popular Questions</h2>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              "What is IIIT Trichy's vision and mission?",
              "Which departments are there?",
              "Tell me about hostel facilities",
              "What are the dining hall and mess timings?",
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q, "user")}
                className="p-2 bg-gray-100 rounded-xl text-sm hover:bg-gray-200"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about IIIT Trichy..."
              className="flex-1 p-2 border rounded-xl text-sm focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="ml-2 p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600"
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
