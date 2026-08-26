import { useState, useRef } from "react";
import "./Games.css";
import { buildGamePrompt } from "./gamePromptTemplates";

// --- lightweight sound effects (Web Audio API, no audio files needed) ---
function useGameSounds() {
  const ctxRef = useRef(null);
  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  };
  const beep = (freq, start, dur, type = "sine", vol = 0.2) => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + start;
      gain.gain.setValueAtTime(vol, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (e) {
      /* audio unavailable, fail silently */
    }
  };
  return {
    playCorrect: () => {
      beep(523.25, 0, 0.15, "sine", 0.22);
      beep(659.25, 0.12, 0.15, "sine", 0.22);
      beep(783.99, 0.24, 0.3, "sine", 0.24);
    },
    playIncorrect: () => {
      beep(220, 0, 0.22, "sawtooth", 0.16);
      beep(164.8, 0.16, 0.32, "sawtooth", 0.16);
    }
  };
}

const ENCOURAGEMENTS = ["Great job! 🎉", "You got it! ⭐", "Nice work! 🥳", "Sharp thinking! 🧠"];
const TRY_AGAIN = ["Not quite — check the explanation below.", "Close! Here's why:", "Good try — let's learn from this one:"];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function Games({ onBack }) {

  const [formData, setFormData] = useState({
    educationLevel: "",
    className: "",
    subject: "",
    topic: "",
    gameType: "",
    numberOfQuestions: "10",
    difficulty: "",
    learningObjectives: "",
    additionalInformation: ""
  });

  const [generatedGame, setGeneratedGame] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [mascotState, setMascotState] = useState("idle"); // idle | happy | sad

  const { playCorrect, playIncorrect } = useGameSounds();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
  };

  const handleGenerate = async () => {
    const prompt = buildGamePrompt(formData);
    setIsGenerating(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/generate-teaching-game", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Failed to generate teaching game.");

      setGeneratedGame(data.game);
      setCurrentQuestion(0);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setSelectedAnswer(null);
      setShowHint(false);
      setGameFinished(false);
      setMascotState("idle");

    } catch (error) {
      console.error("Error generating teaching game:", error);
      alert("Unable to generate the teaching game. Please make sure the EduLead AI backend is running.");
    } finally {
      setIsGenerating(false);
    }
  };

  const levelClass = {
    "Primary": "level-primary",
    "Junior High School": "level-jhs",
    "Senior High School": "level-shs"
  }[formData.educationLevel] || "level-primary";

  const showMascot = formData.educationLevel !== "Senior High School"; // keep SHS visually more grown-up

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);
    const question = generatedGame.questions[currentQuestion];
    const isCorrect = option === question.correct_answer;

    if (isCorrect) {
      const newStreak = streak + 1;
      const bonus = newStreak >= 5 ? 6 : newStreak >= 3 ? 3 : 0;
      setStreak(newStreak);
      setBestStreak((b) => Math.max(b, newStreak));
      setScore((s) => s + question.points + bonus);
      setMascotState("happy");
      playCorrect();
    } else {
      setStreak(0);
      setMascotState("sad");
      playIncorrect();
    }
  };

  const handleNextQuestion = () => {
    setMascotState("idle");
    setShowHint(false);
    if (currentQuestion < generatedGame.questions.length - 1) {
      setCurrentQuestion((q) => q + 1);
      setSelectedAnswer(null);
    } else {
      setGameFinished(true);
    }
  };

  const handleRestartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setSelectedAnswer(null);
    setShowHint(false);
    setGameFinished(false);
    setMascotState("idle");
  };

  const handleNewGame = () => {
    setGeneratedGame(null);
    handleRestartGame();
  };

  const theme = generatedGame?.theme || {
    mascot_emoji: "🎯",
    primary_color: "#4F46E5",
    accent_color: "#FBBF24",
    tagline: "Let's play and learn!"
  };

  const themeStyle = {
    "--game-primary": theme.primary_color,
    "--game-accent": theme.accent_color
  };

  return (
    <div className="games-page">

      <div className="games-header">
        <button className="games-back-button" onClick={onBack}>← Back</button>
        <div className="games-title">
          <div className="games-icon">🎮</div>
          <div><h1>AI Games for Teaching</h1></div>
        </div>
      </div>

      {/* ============ GAME CREATION FORM ============ */}
      {!generatedGame && (
        <div className="games-form-container">
          <div className="games-introduction">
            <h2>Create a Teaching Game</h2>
            <p>Provide your lesson information and EduLead AI will create an interactive classroom game.</p>
          </div>

          <div className="games-form">

            <div className="form-group">
              <label>Education Level</label>
              <select name="educationLevel" value={formData.educationLevel} onChange={handleChange}>
                <option value="">Select education level</option>
                <option>Primary</option>
                <option>Junior High School</option>
                <option>Senior High School</option>
              </select>
            </div>

            <div className="form-group">
              <label>Class</label>
              <select name="className" value={formData.className} onChange={handleChange}>
                <option value="">Select class</option>
                <option>Primary 1</option><option>Primary 2</option><option>Primary 3</option>
                <option>Primary 4</option><option>Primary 5</option><option>Primary 6</option>
                <option>JHS 1</option><option>JHS 2</option><option>JHS 3</option>
                <option>SHS 1</option><option>SHS 2</option><option>SHS 3</option>
              </select>
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="e.g. Science" />
            </div>

            <div className="form-group">
              <label>Topic</label>
              <input type="text" name="topic" value={formData.topic} onChange={handleChange} placeholder="e.g. The Circulatory System" />
            </div>

            <div className="form-group">
              <label>Game Style</label>
              <select name="gameType" value={formData.gameType} onChange={handleChange}>
                <option value="">Select game style</option>
                <option>Quiz Challenge</option>
                <option>Rapid Fire</option>
                <option>Classroom Competition</option>
                <option>Mystery Challenge</option>
              </select>
            </div>

            <div className="form-group">
              <label>Difficulty</label>
              <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
                <option value="">Select difficulty</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Challenging</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>Learning Objectives</label>
              <textarea name="learningObjectives" value={formData.learningObjectives} onChange={handleChange}
                placeholder="What should students learn or demonstrate through the game?" rows="4" />
            </div>

            <div className="form-group full-width">
              <label>Additional Information</label>
              <textarea name="additionalInformation" value={formData.additionalInformation} onChange={handleChange}
                placeholder="Optional teaching context, learner needs, classroom arrangements, etc." rows="4" />
            </div>

            <div className="form-actions">
              <button type="button" className="generate-game-button" onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? "⏳ Creating Your Game..." : "🎮 Create AI Teaching Game"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ============ GAME PLAY ============ */}
      {generatedGame && !gameFinished && (
        <div className={`game-container ${levelClass}`} style={themeStyle}>

          <div className="game-top">
            <div>
              <span className="game-label">{formData.gameType || "AI TEACHING GAME"}</span>
              <h2>{generatedGame.game_title}</h2>
              <p>{theme.tagline}</p>
            </div>
            <div className="score-cluster">
              <div className="score-card">
                <span>SCORE</span>
                <strong>{score}</strong>
              </div>
              {streak > 1 && <div className="streak-badge">🔥 {streak}</div>}
            </div>
          </div>

          <div className="pips-row">
            {generatedGame.questions.map((_, i) => (
              <div
                key={i}
                className={
                  "pip" +
                  (i === currentQuestion ? " active" : "") +
                  (i < currentQuestion ? " done" : "")
                }
              />
            ))}
          </div>

          {showMascot && (
            <div className="mascot-row">
              <div className={`mascot-emoji ${mascotState}`}>{theme.mascot_emoji}</div>
              <div className="mascot-bubble">
                {mascotState === "happy" && pick(ENCOURAGEMENTS)}
                {mascotState === "sad" && pick(TRY_AGAIN)}
                {mascotState === "idle" && generatedGame.instructions}
              </div>
            </div>
          )}

          <div className="question-card">
            <div className="question-number">Question {currentQuestion + 1} of {generatedGame.questions.length}</div>

            <h3>{generatedGame.questions[currentQuestion].question}</h3>

            {selectedAnswer === null && generatedGame.questions[currentQuestion].hint && (
              <button className="hint-button" onClick={() => setShowHint(true)}>
                💡 {showHint ? generatedGame.questions[currentQuestion].hint : "Need a hint?"}
              </button>
            )}

            <div className="answer-grid">
              {generatedGame.questions[currentQuestion].options.map((option, index) => {
                const q = generatedGame.questions[currentQuestion];
                const isCorrect = option === q.correct_answer;
                const isSelected = option === selectedAnswer;

                let answerClass = "answer-button";
                if (selectedAnswer !== null) {
                  if (isCorrect) answerClass += " correct";
                  else if (isSelected) answerClass += " incorrect";
                }

                return (
                  <button
                    key={index}
                    className={answerClass}
                    onClick={() => handleAnswer(option)}
                    disabled={selectedAnswer !== null}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="answer-feedback">
                {selectedAnswer === generatedGame.questions[currentQuestion].correct_answer
                  ? `🎉 Correct! ${generatedGame.questions[currentQuestion].explanation}`
                  : `❌ ${generatedGame.questions[currentQuestion].explanation}`}
              </div>
            )}

            {selectedAnswer !== null && (
              <button className="next-question-button" onClick={handleNextQuestion}>
                {currentQuestion < generatedGame.questions.length - 1 ? "Next Question →" : "Finish Game →"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ============ RESULTS ============ */}
      {generatedGame && gameFinished && (
        <div className="game-results" style={themeStyle}>
          <div className="results-icon">{theme.mascot_emoji}</div>
          <h2>Game Complete!</h2>
          <p className="results-message">{generatedGame.game_title}</p>

          <div className="final-stats">
            <div className="final-score"><span>SCORE</span><strong>{score}</strong></div>
            <div className="final-score"><span>BEST STREAK</span><strong>{bestStreak}</strong></div>
          </div>

          <p>Well done! Use the results to reinforce learning and identify areas that need further attention.</p>

          <div className="results-actions">
            <button onClick={handleRestartGame}>🔄 Play Again</button>
            <button onClick={handleNewGame}>🎮 Create New Game</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Games;