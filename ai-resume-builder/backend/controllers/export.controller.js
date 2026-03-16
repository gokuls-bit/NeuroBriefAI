const puppeteer = require('puppeteer');
const Resume = require('../models/Resume.model');

const generateHtml = (resume, templateName) => {
  // Basic HTML skeleton
  let content = '';
  
  if (templateName === 'MinimalPro' || templateName === 'ExecutiveATS') {
    content = `
      <div style="font-family: 'Times New Roman', serif; padding: 20px;">
        <h1 style="text-align: center; margin-bottom: 5px;">${resume.personalInfo.name}</h1>
        <p style="text-align: center; font-size: 14px; margin-top: 0;">
          ${resume.personalInfo.email} | ${resume.personalInfo.phone} | ${resume.personalInfo.location}<br>
          ${resume.personalInfo.linkedin ? `<a href="${resume.personalInfo.linkedin}">LinkedIn</a> | ` : ''}
          ${resume.personalInfo.github ? `<a href="${resume.personalInfo.github}">GitHub</a> | ` : ''}
          ${resume.personalInfo.portfolio ? `<a href="${resume.personalInfo.portfolio}">Portfolio</a>` : ''}
        </p>
        
        <div style="margin-top: 20px;">
          <h3 style="border-bottom: 1px solid #000; padding-bottom: 5px;">SUMMARY</h3>
          <p>${resume.summary}</p>
        </div>

        <div style="margin-top: 15px;">
          <h3 style="border-bottom: 1px solid #000; padding-bottom: 5px;">SKILLS</h3>
          <p>${resume.skills.join(', ')}</p>
        </div>

        <div style="margin-top: 15px;">
          <h3 style="border-bottom: 1px solid #000; padding-bottom: 5px;">EXPERIENCE</h3>
          ${resume.experience.map(exp => `
            <div style="margin-bottom: 15px;">
              <div style="display: flex; justify-content: space-between;">
                <strong>${exp.company}</strong>
                <span>${exp.duration}</span>
              </div>
              <div><em>${exp.role}</em></div>
              <ul style="margin-top: 5px;">
                ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <div style="margin-top: 15px;">
          <h3 style="border-bottom: 1px solid #000; padding-bottom: 5px;">PROJECTS</h3>
          ${resume.projects.map(proj => `
            <div style="margin-bottom: 10px;">
              <div style="display: flex; justify-content: space-between;">
                <strong>${proj.name}</strong>
                <span>${proj.techStack.join(', ')}</span>
              </div>
              <p style="margin: 5px 0;">${proj.description}</p>
              ${proj.link ? `<a href="${proj.link}">${proj.link}</a>` : ''}
            </div>
          `).join('')}
        </div>

        <div style="margin-top: 15px;">
          <h3 style="border-bottom: 1px solid #000; padding-bottom: 5px;">EDUCATION</h3>
          ${resume.education.map(edu => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <div><strong>${edu.institution}</strong> - ${edu.degree}</div>
              <span>${edu.year}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (templateName === 'ModernTech') {
    content = `
      <div style="font-family: 'Inter', sans-serif; display: flex; min-height: 100vh;">
        <div style="width: 30%; background: #1a1a2e; color: white; padding: 30px;">
          <h1 style="margin: 0; font-size: 24px;">${resume.personalInfo.name}</h1>
          <p style="font-size: 14px; opacity: 0.8; margin-top: 10px;">
            ${resume.personalInfo.email}<br>${resume.personalInfo.phone}<br>${resume.personalInfo.location}
          </p>
          
          <div style="margin-top: 40px;">
            <h4 style="color: #0066ff; text-transform: uppercase; letter-spacing: 1px;">Skills</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 10px;">
              ${resume.skills.map(skill => `<span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px; font-size: 12px;">${skill}</span>`).join('')}
            </div>
          </div>
        </div>
        <div style="width: 70%; padding: 30px; background: white;">
           <h4 style="color: #0066ff; text-transform: uppercase; border-bottom: 2px solid #eee; padding-bottom: 5px;">Summary</h4>
           <p style="font-size: 14px; line-height: 1.6;">${resume.summary}</p>
           
           <h4 style="color: #0066ff; text-transform: uppercase; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 30px;">Experience</h4>
           ${resume.experience.map(exp => `
            <div style="margin-bottom: 20px;">
              <div style="display: flex; justify-content: space-between;">
                <strong>${exp.role}</strong>
                <span style="font-size: 12px; color: #666;">${exp.duration}</span>
              </div>
              <div style="color: #0066ff; font-weight: 500;">${exp.company}</div>
              <ul style="font-size: 13px; line-height: 1.5; margin-top: 8px; padding-left: 18px;">
                ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  return `
    <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
        <style>
          body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; }
          @page { size: A4; margin: 0; }
        </style>
      </head>
      <body>
        ${content}
      </body>
    </html>
  `;
};

const exportPdf = async (req, res) => {
  const { resumeId } = req.params;
  const { templateName = 'MinimalPro' } = req.body;

  try {
    const resume = await Resume.findById(resumeId);
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    if (resume.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const html = generateHtml(resume, templateName);

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '15mm', right: '15mm', bottom: '15mm', left: '15mm' }
    });

    await browser.close();

    res.contentType('application/pdf');
    res.send(pdf);
  } catch (error) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { exportPdf };
