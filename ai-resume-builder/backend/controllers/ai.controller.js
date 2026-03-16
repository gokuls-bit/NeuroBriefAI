const { generateContent } = require('../ai/gemini');
const {
  RESUME_GENERATION_PROMPT,
  ATS_SCORE_PROMPT,
  JOB_MATCH_PROMPT,
  IMPROVE_PROMPT,
  IMPROVE_BULLET_PROMPT
} = require('../ai/prompts');

const generateResume = async (req, res) => {
  const { userInput } = req.body;
  if (!userInput) return res.status(400).json({ message: 'User input is required' });

  try {
    const aiResponse = await generateContent(RESUME_GENERATION_PROMPT(userInput));
    res.json(aiResponse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAtsScore = async (req, res) => {
  const { resumeData } = req.body;
  if (!resumeData) return res.status(400).json({ message: 'Resume data is required' });

  try {
    const resumeText = JSON.stringify(resumeData);
    const aiResponse = await generateContent(ATS_SCORE_PROMPT(resumeText));
    res.json(aiResponse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const matchJob = async (req, res) => {
  const { resumeData, jobDescription } = req.body;
  if (!resumeData || !jobDescription) {
    return res.status(400).json({ message: 'Resume data and job description are required' });
  }

  try {
    const resumeText = JSON.stringify(resumeData);
    const aiResponse = await generateContent(JOB_MATCH_PROMPT(resumeText, jobDescription));
    res.json(aiResponse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const improveResume = async (req, res) => {
  const { resumeData } = req.body;
  if (!resumeData) return res.status(400).json({ message: 'Resume data is required' });

  try {
    const resumeText = JSON.stringify(resumeData);
    const aiResponse = await generateContent(IMPROVE_PROMPT(resumeText));
    res.json(aiResponse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const improveBullet = async (req, res) => {
  const { bullet } = req.body;
  if (!bullet) return res.status(400).json({ message: 'Bullet point is required' });

  try {
    const aiResponse = await generateContent(IMPROVE_BULLET_PROMPT(bullet));
    res.json({ improvedBullet: aiResponse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  generateResume,
  getAtsScore,
  matchJob,
  improveResume,
  improveBullet
};
