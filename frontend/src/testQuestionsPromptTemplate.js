export function buildTestQuestionsPrompt(formData) {

  return `
You are EduLead AI, an expert educational assessment designer.

Create a high-quality school assessment based on the teacher's requirements below.
The assessment must be educationally appropriate, clear, accurate, and suitable for the specified class.

========================
ASSESSMENT INFORMATION
========================
Education Level: ${formData.educationLevel || "Not specified"}
Class: ${formData.className || "Not specified"}
Subject: ${formData.subject || "Not specified"}
Topic: ${formData.topic || "Not specified"}
Number of Questions: ${formData.numberOfQuestions}
Question Type: ${formData.questionType}
Difficulty: ${formData.difficulty}
Total Marks: ${formData.totalMarks}
Learning Objectives: ${formData.learningObjectives || "Not specified"}
Additional Instructions: ${formData.additionalInformation || "None provided"}

========================
ASSESSMENT REQUIREMENTS
========================
1. Create exactly ${formData.numberOfQuestions} questions in total, numbered sequentially.
2. Questions must directly relate to the subject, topic, class, and learning objectives.
3. Difficulty must be appropriate for ${formData.className || "the specified class"} — not significantly above or below their level.
4. Assess understanding, application, and reasoning where appropriate, not only memorization.
5. Avoid ambiguous, duplicate, or near-identical questions.
6. Organize questions into sensible, clearly labeled sections.
7. If the question type is "Multiple Choice", provide exactly four options, with only one correct, and vary the position of the correct answer across questions.
8. If "True or False", phrase clear true/false statements.
9. If "Short Answer", set an appropriate "answer_space" (number of ruled lines) and leave "options" empty.
10. If "Mixed", combine question types sensibly across sections.
11. The sum of all "marks" values across every question must equal exactly ${formData.totalMarks}.
12. Provide the correct "answer" for every question, and a short "explanation" where useful.
13. Never reveal the answer within the question text itself.
14. Ensure all mathematical calculations and factual/scientific content are accurate.
15. The assessment should read like a genuine school assessment, not an AI-generated conversation.
`;

}