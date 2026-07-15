/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { jsPDF } from 'jspdf';
import { portfolioData } from '../data';

// Color themes inspired by the dark modern palette of the portfolio
const COLORS = {
  primary: [2, 6, 23] as [number, number, number],       // Slate 950 (Deep Navy/Charcoal)
  secondary: [5, 150, 105] as [number, number, number],  // Emerald 600
  accent: [249, 115, 22] as [number, number, number],    // Orange 500
  textDark: [30, 41, 59] as [number, number, number],    // Slate 800
  textMuted: [100, 116, 139] as [number, number, number], // Slate 500
  border: [226, 232, 240] as [number, number, number],   // Slate 200
};

const leftMargin = 20;
const rightMargin = 20;
const contentWidth = 170; // 210 - 40
const pageHeight = 297;
const marginBottom = 20;
let currentY = 20;
let doc: jsPDF;

function checkPageOverflow(neededHeight: number) {
  if (currentY + neededHeight > pageHeight - marginBottom) {
    doc.addPage();
    currentY = 20; // reset to top margin
    
    // Draw running page header
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text("Ahmed Samir Elhussieny  |  Professional Curriculum Vitae", leftMargin, 12);
    
    doc.setDrawColor(COLORS.border[0], COLORS.border[1], COLORS.border[2]);
    doc.setLineWidth(0.2);
    doc.line(leftMargin, 14, 190, 14);
    
    currentY = 22; // position below running header
  }
}

function addSectionHeader(title: string) {
  checkPageOverflow(18);
  currentY += 4;
  
  // Section text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
  doc.text(title.toUpperCase(), leftMargin, currentY);
  
  // Section separator line
  currentY += 2;
  doc.setDrawColor(COLORS.secondary[0], COLORS.secondary[1], COLORS.secondary[2]);
  doc.setLineWidth(0.45);
  doc.line(leftMargin, currentY, 190, currentY);
  currentY += 5; // spacing below separator
}

function addWrappedText(
  text: string,
  fontSize: number,
  isBold: boolean,
  color: [number, number, number],
  spacingAfter: number = 4
) {
  doc.setFont('helvetica', isBold ? 'bold' : 'normal');
  doc.setFontSize(fontSize);
  doc.setTextColor(color[0], color[1], color[2]);
  
  const lineSpacing = (fontSize * 0.352778) * 1.35;
  const lines: string[] = doc.splitTextToSize(text, contentWidth);
  const neededHeight = lines.length * lineSpacing + spacingAfter;
  
  checkPageOverflow(neededHeight);
  
  lines.forEach((line) => {
    doc.text(line, leftMargin, currentY);
    currentY += lineSpacing;
  });
  
  currentY += spacingAfter - lineSpacing;
}

function addBulletedItem(
  text: string,
  fontSize: number,
  color: [number, number, number],
  spacingAfter: number = 2.5
) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);
  doc.setTextColor(color[0], color[1], color[2]);
  
  const bulletSymbol = '•';
  const indentWidth = 4.5; // indent of the text
  const textWidth = contentWidth - indentWidth;
  const lineSpacing = (fontSize * 0.352778) * 1.35;
  
  const lines: string[] = doc.splitTextToSize(text, textWidth);
  const neededHeight = lines.length * lineSpacing + spacingAfter;
  
  checkPageOverflow(neededHeight);
  
  // Draw bullet
  doc.setFont('helvetica', 'bold');
  doc.text(bulletSymbol, leftMargin + 0.5, currentY);
  doc.setFont('helvetica', 'normal');
  
  // Draw lines
  lines.forEach((line) => {
    doc.text(line, leftMargin + indentWidth, currentY);
    currentY += lineSpacing;
  });
  
  currentY += spacingAfter - lineSpacing;
}

export function generateCV() {
  const { personalInfo, experiences, skillGroups, projects, education, certifications } = portfolioData;
  
  // Initialize standard A4 PDF document
  doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });
  
  currentY = 20;
  
  // ==================== PAGE 1 HEADER ====================
  // Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
  doc.text(personalInfo.name.toUpperCase(), leftMargin, currentY);
  currentY += 7.5;
  
  // Subtitle / Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(COLORS.secondary[0], COLORS.secondary[1], COLORS.secondary[2]);
  doc.text(personalInfo.title.toUpperCase(), leftMargin, currentY);
  currentY += 4.5;
  
  // Sub-title description
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
  doc.text(personalInfo.subtitle, leftMargin, currentY);
  currentY += 5.5;
  
  // Contact details grid row
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(COLORS.textDark[0], COLORS.textDark[1], COLORS.textDark[2]);
  
  const contactText = `Email: ${personalInfo.email}  |  Location: Cairo, Egypt  |  Portfolio: ahmedsamir.dev`;
  doc.text(contactText, leftMargin, currentY);
  currentY += 4;
  
  // Heavy accent header line
  doc.setDrawColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
  doc.setLineWidth(0.85);
  doc.line(leftMargin, currentY, 190, currentY);
  currentY += 8;
  
  // ==================== PROFESSIONAL SUMMARY ====================
  addSectionHeader("Professional Summary");
  addWrappedText(personalInfo.aboutMe, 9.5, false, COLORS.textDark, 6);
  
  // ==================== CORE SKILLS ====================
  addSectionHeader("Core Competencies & Expertise");
  
  skillGroups.forEach((group) => {
    // Competency Category Subheader
    checkPageOverflow(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    // Academic gets secondary color, automotive gets accent color, hybrid gets primary
    let grpColor = COLORS.primary;
    if (group.track === 'academic') grpColor = COLORS.secondary;
    if (group.track === 'automotive') grpColor = COLORS.accent;
    
    doc.setTextColor(grpColor[0], grpColor[1], grpColor[2]);
    doc.text(group.category, leftMargin, currentY);
    currentY += 4.5;
    
    // Skills bullet details
    group.skills.forEach((skill) => {
      const skillDetail = `${skill.name} (${skill.level}%) - ${skill.description || ''}`;
      addBulletedItem(skillDetail, 8.5, COLORS.textDark, 2);
    });
    currentY += 3; // buffer between skill groups
  });
  
  // ==================== EDUCATION BACKGROUND ====================
  addSectionHeader("Education & Academic Training");
  
  education.forEach((edu) => {
    checkPageOverflow(18);
    // Degree Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    doc.text(edu.degree, leftMargin, currentY);
    
    // Period right-aligned
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text(edu.period, 190, currentY, { align: 'right' });
    currentY += 4;
    
    // Institution
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(COLORS.secondary[0], COLORS.secondary[1], COLORS.secondary[2]);
    doc.text(edu.institution, leftMargin, currentY);
    currentY += 4.5;
    
    // Notes
    addWrappedText(edu.notes, 8.5, false, COLORS.textDark, 5);
  });
  
  // ==================== EXPERIENCE (CHRONOLOGICAL) ====================
  addSectionHeader("Professional Teaching & Instruction Experience");
  
  experiences.forEach((exp) => {
    checkPageOverflow(24);
    
    // Role Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    doc.text(exp.role, leftMargin, currentY);
    
    // Period right-aligned
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text(exp.period, 190, currentY, { align: 'right' });
    currentY += 4;
    
    // Organization and Location
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(COLORS.secondary[0], COLORS.secondary[1], COLORS.secondary[2]);
    doc.text(`${exp.organization}   |   ${exp.location}`, leftMargin, currentY);
    
    // Track label right-aligned
    let trkText = exp.track === 'hybrid' ? '🎓 Academic + 🔧 Auto' : exp.track === 'academic' ? '🎓 Academic Focus' : '🔧 Automotive Focus';
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text(trkText.toUpperCase(), 190, currentY, { align: 'right' });
    currentY += 4.5;
    
    // Responsibilities bulleted
    exp.responsibilities.forEach((resp) => {
      addBulletedItem(resp, 8.5, COLORS.textDark, 2.5);
    });
    
    // Skills Demanded row
    checkPageOverflow(8);
    currentY += 1.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text("CORE SKILLS EXERCISED:", leftMargin, currentY);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    doc.text(exp.skillsGained.join(', '), leftMargin + 40, currentY);
    currentY += 7; // space after experience block
  });
  
  // ==================== LICENSES & CERTIFICATIONS ====================
  addSectionHeader("Licenses & Professional Credentials");
  
  certifications.forEach((cert) => {
    checkPageOverflow(14);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    doc.text(cert.name, leftMargin, currentY);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text(cert.year, 190, currentY, { align: 'right' });
    currentY += 4;
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(COLORS.secondary[0], COLORS.secondary[1], COLORS.secondary[2]);
    doc.text(cert.body, leftMargin, currentY);
    currentY += 4;
    
    addWrappedText(cert.desc, 8.5, false, COLORS.textDark, 4.5);
  });
  
  // ==================== WORKSHOP PROJECTS & INITIATIVES ====================
  addSectionHeader("Selected Technical Projects & Syllabus Engineering");
  
  projects.forEach((proj) => {
    checkPageOverflow(18);
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(COLORS.primary[0], COLORS.primary[1], COLORS.primary[2]);
    doc.text(proj.title, leftMargin, currentY);
    currentY += 4;
    
    addWrappedText(proj.description, 8.5, false, COLORS.textDark, 3.5);
    
    // List top 1-2 outcomes
    if (proj.outcomes && proj.outcomes.length > 0) {
      proj.outcomes.slice(0, 2).forEach((outcome) => {
        addBulletedItem(`Outcome: ${outcome}`, 8, COLORS.secondary, 1.5);
      });
    }
    currentY += 3; // buffer
  });
  
  // ==================== FOOTERS GENERATOR ====================
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    
    // Draw running page footer line
    doc.setDrawColor(COLORS.border[0], COLORS.border[1], COLORS.border[2]);
    doc.setLineWidth(0.2);
    doc.line(leftMargin, 282, 190, 282);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(COLORS.textMuted[0], COLORS.textMuted[1], COLORS.textMuted[2]);
    doc.text(`Page ${i} of ${pageCount}`, 190, 287, { align: 'right' });
    doc.text("Ahmed Samir Elhussieny   |   ahmed.samir.elhussieny@gmail.com   |   Cairo, Egypt", leftMargin, 287);
  }
  
  // Save/Download the PDF to client device
  doc.save('Ahmed_Samir_Elhussieny_CV.pdf');
}
