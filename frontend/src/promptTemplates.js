export function buildLessonPlanPrompt(formData) {

  return `
Act as an experienced professional school teacher and curriculum specialist.

Create a high-quality lesson plan using the information provided below.

LESSON INFORMATION

Education Level: ${formData.educationLevel}
Class: ${formData.className}
Subject: ${formData.subject}
Topic: ${formData.topic}
Lesson Duration: ${formData.duration}
Class Size: ${formData.classSize}

Learning Goals:
${formData.learningObjectives || "Develop appropriate learning objectives based on the topic."}

Additional Information:
${formData.additionalInformation || "None provided."}


IMPORTANT INSTRUCTIONS

1. Design the lesson specifically for the stated education level and class.
2. Make the activities age-appropriate and practical.
3. Ensure the lesson fits within the stated lesson duration.
4. Ensure the lesson objectives are measurable
5. Use active learning where appropriate.
6. Include teacher activities and student activities.
7. Include core competencies/skills that students needs to develop (choose from Critical thinking and Problem Solving, Creativity and Innovation, Communication and Collaboration, Cultural Identity and Global Citizenship, Personal Development and Leadership, Digital Literacy).
8. Include appropriate evaluation methods.
9. Do not invent information about the school.
10. Do not include explanations outside the requested JSON structure.
11. Return ONLY valid JSON.


RETURN THE LESSON PLAN USING EXACTLY THIS STRUCTURE:

{
  "lesson_title": "Title of the lesson",

  "education_level": "${formData.educationLevel}",

  "class": "${formData.className}",

  "subject": "${formData.subject}",

  "topic": "${formData.topic}",

  "duration": "${formData.duration}",

  "class_size": "${formData.classSize}",

  "lesson_summary": "A short description of what the lesson is about.",

  "learning_objectives": [
    "Measurable learning objective 1",
    "Measurable learning objective 2",
    "Measurable learning objective 3"
  ],

  "materials": [
    "Teaching and learning material 1",
    "Teaching and learning material 2"
  ],

  "lesson_procedure": [
    {
      "stage": "Starter/Introduction",
      "time": "X minutes",
      "teacher_activity": "Describe exactly what the teacher does.",
      "student_activity": "Describe exactly what students do.",
      "core_competencies": "Mention the skills learners needs to develop."
      "evaluation": "Describe how the teacher checks understanding."
    },

    {
      "stage": "Main/Presentation",
      "time": "X minutes",
      "teacher_activity": "Describe exactly what the teacher does.",
      "student_activity": "Describe exactly what students do.",
      "core_competencies": "Mention the skills learners needs to develop."
      "evaluation": "Describe how the teacher checks understanding."
    },

    {
      "stage": "Differentiation",
      "time": "X minutes",
      "teacher_activity": "Describe exactly what the teacher does.",
      "student_activity": "Describe exactly what students do.",
      "core_competencies": "Mention the skills learners needs to develop."
      "evaluation": "Describe how the teacher checks understanding."
    },

    {
      "stage": "Plenary/Reflection/Closure",
      "time": "X minutes",
      "teacher_activity": "Describe exactly what the teacher does.",
      "student_activity": "Describe exactly what students do.",
      "core_competencies": "Mention the skills learners needs to develop."
      "evaluation": "Describe how the teacher checks understanding."
    }
  ],

  "homework": "Provide an appropriate homework activity"
}


CRITICAL REQUIREMENTS

- The response MUST be valid JSON.
- Do NOT use Markdown.
- Do NOT put the JSON inside triple backticks.
- Do NOT add introductory or concluding text.
- Use exactly the property names specified above.
- "lesson_procedure" MUST be an array.
- Every lesson procedure item MUST contain:
  "stage",
  "time",
  "teacher_activity",
  "student_activity",
  "core_competencies",
  "evaluation".
- The total time allocated to all lesson procedure stages MUST equal ${formData.duration}.
- Make the lesson realistic for the available class time.
`;
}