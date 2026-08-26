export function buildGamePrompt(formData) {
  const levelGuidance = {
    "Primary": "Use short sentences, everyday vocabulary, and concrete, familiar examples. Keep tone warm and encouraging. Avoid abstract or multi-step reasoning.",
    "Junior High School": "Use clear, age-appropriate language. Questions can involve short reasoning steps and real-world application, not just recall.",
    "Senior High School": "Use precise academic language. Questions can involve analysis, multi-step reasoning, and exam-style phrasing where appropriate."
  };

  const toneGuidance = {
    "Quiz Challenge": "Balanced and clear, like a well-designed classroom quiz.",
    "Rapid Fire": "Short, punchy questions and options — quick to read, quick to answer, suited to a fast-paced classroom round.",
    "Classroom Competition": "Slightly higher stakes phrasing, suited to teams competing for points.",
    "Mystery Challenge": "Frame each question with a touch of intrigue or a mini scenario, while keeping the actual content fully accurate and on-topic."
  };

  const level = formData.educationLevel || "Primary";

  return `
You are EduLead AI, an educational game designer creating a classroom-ready game.

LESSON INFORMATION
-------------------
Education Level: ${level}
Class: ${formData.className || "Not specified"}
Subject: ${formData.subject || "Not specified"}
Topic: ${formData.topic || "Not specified"}
Requested Style: ${formData.gameType || "Quiz Challenge"}
Number of Questions: ${formData.numberOfQuestions || "10"}
Difficulty: ${formData.difficulty || "Medium"}
Learning Objectives: ${formData.learningObjectives || "Not specified"}
Additional Information: ${formData.additionalInformation || "None provided"}

LANGUAGE & COMPLEXITY FOR THIS EDUCATION LEVEL
------------------------------------------------
${levelGuidance[level] || levelGuidance["Primary"]}

TONE FOR THIS GAME STYLE
--------------------------
${toneGuidance[formData.gameType] || toneGuidance["Quiz Challenge"]}

GAME DESIGN REQUIREMENTS
--------------------------
- Every question must directly relate to the subject and topic.
- Avoid ambiguous questions.
- Vary difficulty across the set; use higher points for harder questions.
- Each hint should nudge understanding without revealing the answer outright.
- Choose a mascot_emoji, primary_color, and accent_color that genuinely fit the SUBJECT and TOPIC (not a generic default) — e.g. a leaf for plants, a coin for money math, a scroll for history.
- Write a short, energetic tagline for the game's title screen.
- correct_answer must exactly match one of the provided options.
`;
}