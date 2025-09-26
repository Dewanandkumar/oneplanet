import type { Route } from "./+types/quizzes";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Quizzes • One Planet" }];
}

type Question = {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  points: number;
};

const questions: Question[] = [
  {
    id: "1",
    question: "What is the primary cause of global warming?",
    options: ["Deforestation", "Greenhouse gases", "Ocean pollution", "Solar radiation"],
    correct: 1,
    explanation: "Greenhouse gases like CO2 trap heat in the atmosphere, causing global warming.",
    points: 100
  },
  {
    id: "2", 
    question: "Which renewable energy source is most efficient?",
    options: ["Solar", "Wind", "Hydroelectric", "Geothermal"],
    correct: 2,
    explanation: "Hydroelectric power has the highest efficiency rate among renewable sources.",
    points: 150
  },
  {
    id: "3",
    question: "How much of Earth's water is freshwater?",
    options: ["2.5%", "10%", "25%", "50%"],
    correct: 0,
    explanation: "Only 2.5% of Earth's water is freshwater, and most is frozen in glaciers.",
    points: 200
  },
  {
    id: "4",
    question: "What is the main benefit of composting?",
    options: ["Reduces waste", "Creates fertilizer", "Both A and B", "Neither A nor B"],
    correct: 2,
    explanation: "Composting reduces landfill waste and creates nutrient-rich fertilizer.",
    points: 120
  },
  {
    id: "5",
    question: "Which activity has the highest carbon footprint?",
    options: ["Walking", "Cycling", "Driving", "Flying"],
    correct: 3,
    explanation: "Flying produces the most CO2 emissions per mile traveled.",
    points: 180
  }
];

export default function Quizzes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [streak, setStreak] = useState(0);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".quiz-card",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    });
  }, [currentQuestion]);

  const handleAnswerSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === question.correct) {
      setScore(score + question.points);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setStreak(0);
    setQuizComplete(false);
  };

  if (quizComplete) {
    return (
      <main ref={containerRef} className="container mx-auto px-6 py-16">
        <div className="quiz-card glass-panel p-8 max-w-2xl mx-auto text-center">
          <div className="absolute inset-0 -z-10">
            <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[5, 5, 5]} intensity={1.2} />
              <Stars radius={100} depth={50} count={2000} factor={4} fade speed={1} />
              <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
                <mesh>
                  <torusGeometry args={[1.5, 0.5, 16, 32]} />
                  <meshStandardMaterial color="#00d1ff" metalness={0.3} roughness={0.2} />
                </mesh>
              </Float>
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </div>
          
          <h1 className="text-4xl font-extrabold text-white mb-4">Quiz Complete!</h1>
          <div className="text-6xl mb-4">🎉</div>
          
          <div className="space-y-4 text-white">
            <div className="text-2xl">
              <span className="text-gray-300">Final Score: </span>
              <span className="text-cyan-300 font-bold">{score.toLocaleString()} points</span>
            </div>
            <div className="text-lg">
              <span className="text-gray-300">Questions Correct: </span>
              <span className="text-green-400 font-semibold">{Math.round(score / 100)}/5</span>
            </div>
            <div className="text-lg">
              <span className="text-gray-300">Accuracy: </span>
              <span className="text-yellow-400 font-semibold">{Math.round((score / 100) / 5 * 100)}%</span>
            </div>
          </div>
          
          <button
            onClick={resetQuiz}
            className="mt-8 px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-gray-900 font-semibold rounded-lg transition-colors"
          >
            Take Quiz Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main ref={containerRef} className="container mx-auto px-6 py-16">
      <div className="quiz-card glass-panel p-8 max-w-4xl mx-auto">
        <div className="absolute inset-0 -z-10">
          <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <Stars radius={100} depth={50} count={2000} factor={4} fade speed={1} />
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1.2}>
              <mesh>
                <octahedronGeometry args={[1.2, 0]} />
                <meshStandardMaterial color="#9b59ff" metalness={0.3} roughness={0.2} />
              </mesh>
            </Float>
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Eco Quiz Challenge</h1>
            <p className="text-gray-200">Test your environmental knowledge!</p>
          </div>
          <div className="text-right">
            <div className="text-cyan-300 font-bold text-xl">{score.toLocaleString()} pts</div>
            <div className="text-orange-400 text-sm">Streak: {streak}</div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-300 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{question.points} points</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">{question.question}</h2>
          
          <div className="grid gap-3">
            {question.options.map((option, index) => {
              let buttonClass = "glass-panel p-4 text-left text-white hover:bg-white/10 transition-all duration-200 cursor-pointer";
              
              if (showResult) {
                if (index === question.correct) {
                  buttonClass += " bg-green-500/20 border-green-500";
                } else if (index === selectedAnswer && index !== question.correct) {
                  buttonClass += " bg-red-500/20 border-red-500";
                } else {
                  buttonClass += " opacity-50";
                }
              }
              
              return (
                <button
                  key={index}
                  className={buttonClass}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {showResult && (
          <div className="mb-6 p-4 glass-panel">
            <div className={`text-lg font-semibold mb-2 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
            </div>
            <p className="text-gray-200">{question.explanation}</p>
            {isCorrect && (
              <div className="text-cyan-300 font-semibold mt-2">
                +{question.points} points {streak > 1 && `(+${streak * 10} streak bonus)`}
              </div>
            )}
          </div>
        )}

        {showResult && (
          <button
            onClick={handleNext}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-semibold rounded-lg transition-all duration-200"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </main>
  );
}