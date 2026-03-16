const RESUME_GENERATION_PROMPT = (userInput) => `
You are a professional resume writer specializing in tech industry resumes.
Convert the following raw user information into a complete, ATS-optimized resume.

Rules:
- Use strong action verbs (Built, Designed, Engineered, Led, Improved, Reduced, Increased)
- Add measurable achievements wherever possible (e.g., "Reduced load time by 40%")
- Write concise bullet points (1–2 lines each)
- Follow tech industry formatting standards
- Structure: Summary → Skills → Experience → Projects → Education → Certifications
- Output must be formatted as a valid JSON object matching the Resume schema

User Information:
${userInput}

Return ONLY a valid JSON object. No explanation, no markdown.
`;

const ATS_SCORE_PROMPT = (resumeText) => `
You are an ATS (Applicant Tracking System) expert.
Analyze the following resume and return a score out of 100 with a detailed breakdown.

Scoring criteria:
- Keyword density and relevance (25 points)
- Measurable achievements and impact (20 points)
- Formatting and structure clarity (20 points)
- Action verb usage (15 points)
- Length and conciseness (10 points)
- Section completeness (10 points)

Resume:
${resumeText}

Return ONLY a valid JSON object in this exact format:
{
  "score": <number>,
  "breakdown": {
    "keywords": <number>,
    "achievements": <number>,
    "formatting": <number>,
    "actionVerbs": <number>,
    "length": <number>,
    "completeness": <number>
  },
  "suggestions": ["<string>", "<string>", "<string>"]
}
`;

const JOB_MATCH_PROMPT = (resumeText, jobDescription) => `
You are a hiring expert and resume coach.
Compare the resume below with the provided job description.

Resume:
${resumeText}

Job Description:
${jobDescription}

Analyze and return ONLY a valid JSON object in this exact format:
{
  "matchScore": <number between 0-100>,
  "matchedKeywords": ["<keyword>"],
  "missingKeywords": ["<keyword>"],
  "suggestions": ["<actionable suggestion string>"],
  "summary": "<2 sentence explanation of the match>"
}
`;

const IMPROVE_PROMPT = (resumeText) => `
You are a senior tech resume coach.
Review the following resume and provide specific, actionable improvements.

Focus on:
- Weak bullet points that need stronger action verbs
- Missing measurable achievements
- Vague descriptions that need specificity
- Skills that should be added or removed
- Summary improvements

Resume:
${resumeText}

Return ONLY a valid JSON object:
{
  "overallFeedback": "<string>",
  "improvements": [
    {
      "section": "<section name>",
      "original": "<original text>",
      "improved": "<improved version>",
      "reason": "<why this is better>"
    }
  ]
}
`;

const IMPROVE_BULLET_PROMPT = (bullet) => `
You are a tech resume expert. Rewrite the following resume bullet point to be more impactful, using strong action verbs and quantifiable achievements.

Bullet: ${bullet}

Return ONLY the improved bullet point as a string.
`;

const LINKEDIN_OPTIMIZER_PROMPT = (linkedInText) => `
You are a LinkedIn optimization expert. Rewrite the following LinkedIn profile to be more impactful, keyword-rich, and attractive to recruiters in the tech industry.

LinkedIn Text: ${linkedInText}

Return a valid JSON object with:
{
  "headline": "Suggested headline",
  "about": "Optimized About section",
  "skills": ["Skill 1", "Skill 2"]
}
`;

module.exports = {
  RESUME_GENERATION_PROMPT,
  ATS_SCORE_PROMPT,
  JOB_MATCH_PROMPT,
  IMPROVE_PROMPT,
  IMPROVE_BULLET_PROMPT,
  LINKEDIN_OPTIMIZER_PROMPT
};
