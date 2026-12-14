import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ChevronRight, ChevronLeft, Target, Users, Brain, Zap } from "lucide-react";

type Category = "technical" | "soft" | "aptitude";

const categories: { id: Category; label: string; icon: React.ReactNode; color: string; questions: number }[] = [
  { id: "technical", label: "Technical Skills", icon: <Target size={20} />, color: "bg-blue-50 border-blue-200 text-blue-700", questions: 30 },
  { id: "soft", label: "Soft Skills", icon: <Users size={20} />, color: "bg-violet-50 border-violet-200 text-violet-700", questions: 20 },
  { id: "aptitude", label: "Aptitude Test", icon: <Brain size={20} />, color: "bg-emerald-50 border-emerald-200 text-emerald-700", questions: 25 },
];

const technicalQuestions = [
  { q: "Which Java concept allows a class to inherit from multiple interfaces?", opts: ["Multiple Inheritance", "Interface Implementation", "Abstract Class", "Polymorphism"], answer: 1 },
  { q: "What does SQL JOIN do?", opts: ["Combines rows from two or more tables", "Deletes records", "Updates column values", "Creates a new table"], answer: 0 },
  { q: "Which HTTP method is idempotent?", opts: ["POST", "DELETE", "GET", "PATCH"], answer: 2 },
  { q: "In Python, what is a decorator?", opts: ["A design pattern", "A function that modifies another function", "A data structure", "A module"], answer: 1 },
];

const softQuestions = [
  { q: "In a team conflict, your first step is to:", opts: ["Escalate to manager immediately", "Understand all perspectives first", "Ignore and focus on work", "Send a formal complaint"], answer: 1 },
  { q: "When given an impossible deadline, you should:", opts: ["Agree silently and overwork", "Clearly communicate constraints and propose alternatives", "Refuse the task", "Do partial work without informing"], answer: 1 },
  { q: "Effective communication involves:", opts: ["Speaking clearly only", "Active listening and clear expression", "Avoiding confrontation", "Using technical jargon"], answer: 1 },
];

const aptitudeQuestions = [
  { q: "If a train travels 120 km in 1.5 hours, what is its speed in km/h?", opts: ["60", "80", "90", "100"], answer: 1 },
  { q: "Complete the series: 2, 6, 12, 20, ___", opts: ["28", "30", "32", "36"], answer: 1 },
  { q: "Choose the word most similar to 'Eloquent':", opts: ["Silent", "Articulate", "Aggressive", "Hesitant"], answer: 1 },
];

const questionSets: Record<Category, typeof technicalQuestions> = {
  technical: technicalQuestions,
  soft: softQuestions,
  aptitude: aptitudeQuestions,
};

export default function Assessment() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState<Set<Category>>(new Set());
  const [selected, setSelected] = useState<number | null>(null);

  const questions = activeCategory ? questionSets[activeCategory] : [];
  const totalAnswered = Object.keys(answers).length;
  const totalQuestions = categories.reduce((a, c) => a + questionSets[c.id].length, 0);

  const handleAnswer = (idx: number) => setSelected(idx);

  const handleNext = () => {
    if (selected === null || !activeCategory) return;
    setAnswers((prev) => ({ ...prev, [`${activeCategory}-${currentQ}`]: selected }));
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setCompleted((prev) => new Set([...prev, activeCategory]));
      setActiveCategory(null);
      setCurrentQ(0);
      setSelected(null);
    }
  };

  if (activeCategory) {
    const q = questions[currentQ];
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="text-sm text-gray-500 mb-1">{categories.find((c) => c.id === activeCategory)?.label}</div>
            <h1 className="font-display text-xl font-bold text-gray-900">Question {currentQ + 1} of {questions.length}</h1>
          </div>
          <button onClick={() => { setActiveCategory(null); setCurrentQ(0); setSelected(null); }} className="text-gray-400 hover:text-gray-600 text-sm">Exit Section</button>
        </div>

        {/* Progress bar */}
        <div className="bg-gray-100 rounded-full h-2 mb-8">
          <div className="bg-blue-700 h-2 rounded-full transition-all" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-6">
          <p className="font-display text-lg font-semibold text-gray-900 mb-6 leading-relaxed">{q.q}</p>
          <div className="space-y-3">
            {q.opts.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left px-5 py-3.5 rounded-xl border-2 text-sm transition-all ${selected === i ? "border-blue-600 bg-blue-50 text-blue-900 font-medium" : "border-gray-100 hover:border-gray-200 text-gray-700"}`}
              >
                <span className="font-mono text-xs mr-3 text-gray-400">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => { if (currentQ > 0) { setCurrentQ(currentQ - 1); setSelected(null); } }}
            disabled={currentQ === 0}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={16} /> Previous
          </button>
          <button
            onClick={handleNext}
            disabled={selected === null}
            className="bg-blue-900 hover:bg-blue-800 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors flex items-center gap-2"
          >
            {currentQ === questions.length - 1 ? "Complete Section" : "Next Question"}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  const allDone = completed.size === categories.length;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-blue-700 text-xs font-medium mb-4">
          <Zap size={12} />
          AI-Powered Assessment
        </div>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Discover Your Industry Readiness</h1>
        <p className="text-gray-500">Complete all three assessment modules to generate your verified skill profile and receive personalized career recommendations.</p>
      </div>

      {/* Overall progress */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
          <span className="text-sm text-gray-500">{totalAnswered} / {totalQuestions} questions answered</span>
        </div>
        <div className="bg-gray-100 rounded-full h-2">
          <div className="bg-blue-700 h-2 rounded-full transition-all" style={{ width: `${totalQuestions > 0 ? (totalAnswered / totalQuestions) * 100 : 0}%` }} />
        </div>
      </div>

      <div className="grid gap-4 mb-6">
        {categories.map((cat) => {
          const isDone = completed.has(cat.id);
          return (
            <div key={cat.id} className={`bg-white rounded-2xl border shadow-sm p-6 ${isDone ? "border-emerald-100" : "border-gray-100"}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center ${isDone ? "bg-emerald-50 border-emerald-200 text-emerald-700" : cat.color}`}>
                    {isDone ? <CheckCircle size={20} className="text-emerald-600" /> : cat.icon}
                  </div>
                  <div>
                    <div className="font-display font-bold text-gray-900">{cat.label}</div>
                    <div className="text-gray-500 text-sm">{cat.questions} questions · ~{Math.ceil(cat.questions * 1.5)} minutes</div>
                    {cat.id === "technical" && <div className="text-xs text-gray-400 mt-0.5">Java, Python, SQL, Web Dev, Cloud</div>}
                    {cat.id === "soft" && <div className="text-xs text-gray-400 mt-0.5">Communication, Leadership, Teamwork, Problem Solving</div>}
                    {cat.id === "aptitude" && <div className="text-xs text-gray-400 mt-0.5">Logical Reasoning, Quantitative, Verbal</div>}
                  </div>
                </div>
                {isDone ? (
                  <span className="badge-green text-xs px-3 py-1 rounded-full font-medium">Completed ✓</span>
                ) : (
                  <button
                    onClick={() => { setActiveCategory(cat.id); setCurrentQ(0); setSelected(null); }}
                    className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                  >
                    Start Assessment
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {allDone && (
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-6 text-center">
          <CheckCircle size={40} className="text-cyan-400 mx-auto mb-3" />
          <h3 className="font-display text-xl font-bold text-white mb-2">All Assessments Complete!</h3>
          <p className="text-blue-200 text-sm mb-4">Your AI-powered skill profile is ready. View your results, skill gaps, and personalized recommendations.</p>
          <button onClick={() => navigate("/student/profile")} className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors">
            Generate Skill Profile →
          </button>
        </div>
      )}
    </div>
  );
}
