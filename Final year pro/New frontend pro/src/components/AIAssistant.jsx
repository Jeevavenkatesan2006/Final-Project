import React, { useState, useEffect } from "react";
import Spline from "@splinetool/react-spline";

/* ✅ EXTENDED KNOWLEDGE BASE (IT + NON-IT) */
const knowledgeBase = [
  // IT COURSES
  {
    keywords: ["python"],
    answer:
      "Python is a beginner-friendly programming language used in AI, automation, data science, backend development, and scripting.",
  },
  {
    keywords: ["html", "css", "javascript", "frontend"],
    answer:
      "Frontend development focuses on building user interfaces using HTML, CSS, and JavaScript. React is commonly used for modern frontend apps.",
  },
  {
    keywords: ["react", "mern", "full stack"],
    answer:
      "Full Stack (MERN) includes MongoDB, Express, React, and Node.js, allowing you to build complete web applications.",
  },
  {
    keywords: ["data science", "machine learning"],
    answer:
      "Data Science involves data analysis, statistics, Python, and machine learning to extract insights and predictions.",
  },
  {
    keywords: ["ai", "artificial intelligence"],
    answer:
      "Artificial Intelligence enables machines to simulate human intelligence such as learning, reasoning, and decision-making.",
  },
  {
    keywords: ["cloud", "aws", "devops"],
    answer:
      "Cloud computing provides scalable infrastructure. DevOps focuses on automation, CI/CD pipelines, Docker, Kubernetes, and AWS.",
  },
  {
    keywords: ["cybersecurity", "ethical hacking"],
    answer:
      "Cybersecurity protects systems from attacks. Ethical hacking identifies vulnerabilities legally.",
  },
  {
    keywords: ["ui", "ux", "design"],
    answer:
      "UI/UX design focuses on user experience, usability, accessibility, and interface design using tools like Figma.",
  },
  {
    keywords: ["blockchain", "web3"],
    answer:
      "Blockchain is a decentralized ledger technology. Web3 enables decentralized applications using smart contracts.",
  },
  {
    keywords: ["genai", "prompt", "chatgpt"],
    answer:
      "Generative AI creates content like text, images, and code. Prompt engineering helps get better outputs from AI models.",
  },

  // NON-IT / CAREER / GENERAL
  {
    keywords: ["government job", "govt job", "ssc", "upsc", "tnpsc", "bank exam"],
    answer:
      "Government jobs require preparation in aptitude, reasoning, general knowledge, and subject-specific topics depending on the exam.",
  },
  {
    keywords: ["aptitude", "reasoning", "quantitative"],
    answer:
      "Aptitude includes quantitative ability, logical reasoning, and problem-solving skills commonly asked in interviews and exams.",
  },
  {
    keywords: ["communication", "soft skills"],
    answer:
      "Soft skills include communication, teamwork, time management, and problem-solving. These are essential for any career.",
  },
  {
    keywords: ["career", "job", "placement"],
    answer:
      "Career planning involves choosing skills, gaining experience, building a resume, and preparing for interviews.",
  },
];

/* ✅ DEFAULT SMART RESPONSE */
const defaultAnswer = (question) =>
  `Your question: "${question}"

This is a valid topic related to learning, careers, or skill development.

Please explore the relevant course section or ask a more specific question (example: career path, syllabus, roadmap, or job preparation).`;

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("AI_CHAT_HISTORY");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  const saveChat = (updated) => {
    setMessages(updated);
    localStorage.setItem("AI_CHAT_HISTORY", JSON.stringify(updated));
  };

  const handleRefresh = () => {
    localStorage.removeItem("AI_CHAT_HISTORY");
    setMessages([]);
  };

  const getAnswer = (question) => {
    const q = question.toLowerCase();
    const found = knowledgeBase.find((item) =>
      item.keywords.some((k) => q.includes(k))
    );
    return found ? found.answer : defaultAnswer(question);
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    const replyMsg = { role: "assistant", content: getAnswer(input) };

    saveChat([...messages, userMsg, replyMsg]);
    setInput("");
  };

  return (
    <>
      <div
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-xl cursor-pointer flex items-center justify-center text-white text-3xl z-[9999]"
      >
        🤖
      </div>

      {open && (
        <div className="fixed bottom-24 right-6 w-96 h-[580px] bg-black/70 backdrop-blur-xl border border-white/20 rounded-2xl flex flex-col z-[9999]">
          <div className="h-48 border-b border-white/10">
            <Spline scene="https://prod.spline.design/BEXa5ETIFJuYw8Qe/scene.splinecode" />
          </div>

          <div className="flex justify-between items-center p-3 text-white text-sm border-b border-white/10">
            <span>AI Assistant</span>
            <button
              onClick={handleRefresh}
              className="bg-red-500 px-2 py-1 rounded text-xs"
            >
              Refresh
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.length === 0 && (
              <p className="text-gray-400 text-center text-sm">
                👋 Ask any course related questions
              </p>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[80%] ${
                  m.role === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "mr-auto bg-gray-700 text-white"
                }`}
              >
                {m.content}
              </div>
            ))}
          </div>

          <div className="p-3 flex gap-2 border-t border-white/10">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 bg-white/20 text-white px-3 py-2 rounded-lg"
              placeholder="Ask any IT or NON-IT question..."
            />
            <button
              onClick={sendMessage}
              className="px-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
