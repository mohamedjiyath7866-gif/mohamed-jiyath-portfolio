import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFParse } from 'pdf-parse';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');
const resumePath = path.join(projectRoot, 'public', 'assets', 'Mohamed-Jiyath-Resume.pdf');
const outputPath = path.join(projectRoot, 'src', 'data', 'generatedProfile.ts');
const monthPattern = '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t)?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';
const dateRangePattern = new RegExp(`(.+?)\\s+((?:${monthPattern}\\s+\\d{4}|\\d{4})\\s*-\\s*(?:${monthPattern}\\s+\\d{4}|\\d{4}|Present))$`, 'i');

const emptyProfile = {
  name: '',
  headline: '',
  location: '',
  phone: '',
  email: '',
  linkedin: '',
  github: '',
  about: '',
  interests: [],
  skills: {
    logistics: [],
    technical: [],
    professional: [],
  },
  education: [],
  experience: [],
  internships: [],
  certifications: [],
  projects: [],
  achievements: [],
  resume: '/assets/Mohamed-Jiyath-Resume.pdf',
};

const headingAliases = new Map([
  ['ABOUT', 'about'],
  ['SUMMARY', 'about'],
  ['PROFILE', 'about'],
  ['CAREER OBJECTIVE', 'about'],
  ['OBJECTIVE', 'about'],
  ['EDUCATION', 'education'],
  ['EDUCATIONAL QUALIFICATION', 'education'],
  ['EXPERIENCE', 'experience'],
  ['WORK EXPERIENCE', 'experience'],
  ['PROFESSIONAL EXPERIENCE', 'experience'],
  ['INTERNSHIP', 'internships'],
  ['INTERNSHIPS', 'internships'],
  ['SKILLS', 'skills'],
  ['TECHNICAL SKILLS', 'skills'],
  ['CORE SKILLS', 'skills'],
  ['SOFT SKILLS', 'softSkills'],
  ['CERTIFICATION', 'certifications'],
  ['CERTIFICATIONS', 'certifications'],
  ['PROJECT', 'projects'],
  ['PROJECTS', 'projects'],
  ['ACHIEVEMENT', 'achievements'],
  ['ACHIEVEMENTS', 'achievements'],
  ['LANGUAGES', 'ignore'],
  ['PERSONAL DETAILS', 'ignore'],
]);

try {
  const previousProfile = await readExistingProfile();
  const text = await extractResumeText();
  const parsedProfile = parseResume(text, previousProfile);
  const mergedProfile = mergeProfiles(previousProfile, parsedProfile);

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, renderGeneratedProfile(mergedProfile));

  console.log(`Generated ${path.relative(projectRoot, outputPath)} from ${path.relative(projectRoot, resumePath)}.`);
} catch (error) {
  console.error(`Resume sync failed: ${error.message}`);
  process.exitCode = 1;
}

async function readExistingProfile() {
  try {
    const existing = await fs.readFile(outputPath, 'utf8');
    const match = existing.match(/export const profile = (\{[\s\S]*\});\s*export default profile;/);

    if (!match) {
      throw new Error(`Could not read existing generated profile from ${path.relative(projectRoot, outputPath)}.`);
    }

    const parsed = JSON.parse(match[1]);
    return { ...emptyProfile, ...parsed };
  } catch (error) {
    if (error.code === 'ENOENT') {
      return structuredClone(emptyProfile);
    }

    if (error instanceof SyntaxError) {
      throw new Error(`Existing generated profile is invalid JSON in ${path.relative(projectRoot, outputPath)}.`);
    }

    throw error;
  }
}

async function extractResumeText() {
  let buffer;

  try {
    buffer = await fs.readFile(resumePath);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`Resume PDF was not found at ${path.relative(projectRoot, resumePath)}.`);
    }

    throw new Error(`Could not read the resume PDF at ${path.relative(projectRoot, resumePath)}.`);
  }

  try {
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    await parser.destroy();

    if (!result.text || !result.text.trim()) {
      throw new Error('The resume PDF did not return any text.');
    }

    return result.text;
  } catch (error) {
    throw new Error(`Could not extract text from ${path.relative(projectRoot, resumePath)}. ${error.message}`);
  }
}

function parseResume(text, previousProfile) {
  const lines = cleanLines(text);
  const { headerLines, sections } = splitSections(lines);
  const contactInfo = parseHeader(headerLines, previousProfile);

  const about = joinSectionText(sections.about);
  const education = parseEducation(sections.education);
  const experience = parseRoleEntries(sections.experience);
  const internships = parseRoleEntries(sections.internships);
  const parsedSkills = parseSkills(sections.skills, sections.softSkills);
  const certifications = parseCertifications(sections.certifications);
  const projects = parseProjects(sections.projects, previousProfile.projects);
  const achievements = parseBulletList(sections.achievements);

  return {
    ...emptyProfile,
    ...contactInfo,
    about,
    education,
    experience,
    internships,
    skills: parsedSkills,
    certifications,
    projects,
    achievements,
    resume: '/assets/Mohamed-Jiyath-Resume.pdf',
  };
}

function cleanLines(text) {
  return text
    .replace(/\r/g, '')
    .replace(/\u00a0/g, ' ')
    .replace(/\u00e2\u20ac\u00a2/g, ' | ')
    .replace(/[\u2013\u2014]/g, '-')
    .split('\n')
    .map((line) => line.replace(/\t/g, '    ').trimEnd())
    .map((line) => line.replace(/^\s*[\u25cf\u2022]\s*/u, '- ').replace(/\s+[\u25cf\u2022]\s+/gu, ' | ').trim())
    .filter((line) => line && !/^Page \d+ of \d+$/i.test(line) && !/^-- \d+ of \d+ --$/i.test(line) && line !== 'SIGNATURE');
}

function splitSections(lines) {
  const headerLines = [];
  const sections = {};
  let currentSection = 'header';

  for (const rawLine of lines) {
    const key = headingAliases.get(normalizeHeading(rawLine));

    if (key) {
      currentSection = key;
      if (currentSection !== 'header' && currentSection !== 'ignore') {
        sections[currentSection] = sections[currentSection] ?? [];
      }
      continue;
    }

    if (currentSection === 'header') {
      headerLines.push(rawLine.trim());
      continue;
    }

    if (currentSection === 'ignore') {
      continue;
    }

    sections[currentSection] = sections[currentSection] ?? [];
    sections[currentSection].push(rawLine.trim());
  }

  return { headerLines, sections };
}

function parseHeader(headerLines, previousProfile) {
  const nameLine = headerLines.find((line) => !line.includes('@') && !line.includes('|')) ?? previousProfile.name;
  const contactLine = headerLines.find((line) => line.includes('@') || line.includes('linkedin.com') || line.includes('+')) ?? '';
  const contactParts = contactLine.split('|').map((part) => normalizeWhitespace(part)).filter(Boolean);
  const location = contactParts.find((part) => !part.includes('@') && !/linkedin\.com/i.test(part) && !/github\.com/i.test(part) && !/\+?\d/.test(part)) ?? '';
  const phoneMatch = contactLine.match(/(\+?\d[\d\s-]{7,}\d)/);
  const emailMatch = contactLine.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const linkedinMatch = contactLine.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s|]+/i);
  const githubMatch = contactLine.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s|]+/i);

  return {
    name: toTitleCase(normalizeWhitespace(nameLine)),
    headline: previousProfile.headline,
    location,
    phone: phoneMatch ? normalizeWhitespace(phoneMatch[1]) : '',
    email: emailMatch ? emailMatch[0] : '',
    linkedin: linkedinMatch ? ensureHttps(linkedinMatch[0]) : '',
    github: githubMatch ? ensureHttps(githubMatch[0]) : previousProfile.github,
    interests: previousProfile.interests,
  };
}

function parseEducation(lines = []) {
  const entries = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const dateMatch = splitTrailingPeriod(line);

    if (!dateMatch) {
      continue;
    }

    const institutionLines = [];
    let nextIndex = index + 1;

    while (nextIndex < lines.length && !splitTrailingPeriod(lines[nextIndex])) {
      institutionLines.push(normalizeWhitespace(lines[nextIndex]));
      nextIndex += 1;
    }

    const [degree, specialization = ''] = splitOnce(dateMatch.prefix, ' - ');

    entries.push({
      degree: normalizeWhitespace(degree),
      specialization: normalizeWhitespace(specialization),
      period: normalizePeriod(dateMatch.period),
      institution: normalizeWhitespace(institutionLines.join(' ')),
      active: /Present/i.test(dateMatch.period),
    });

    index = nextIndex - 1;
  }

  return entries;
}

function parseRoleEntries(lines = []) {
  const entries = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const dateMatch = splitTrailingPeriod(line);

    if (!dateMatch) {
      continue;
    }

    const [title, organization = ''] = splitOnce(dateMatch.prefix, ' - ');
    const highlights = [];
    let nextIndex = index + 1;

    while (nextIndex < lines.length && !splitTrailingPeriod(lines[nextIndex])) {
      const nextLine = lines[nextIndex];

      if (isBulletLine(nextLine)) {
        highlights.push(stripBullet(nextLine));
      } else if (highlights.length > 0) {
        highlights[highlights.length - 1] = `${highlights[highlights.length - 1]} ${normalizeWhitespace(nextLine)}`.trim();
      }

      nextIndex += 1;
    }

    entries.push({
      title: normalizeWhitespace(title),
      organization: normalizeWhitespace(organization),
      period: normalizePeriod(dateMatch.period),
      summary: highlights[0] ?? '',
      highlights,
    });

    index = nextIndex - 1;
  }

  return entries;
}

function parseSkills(skillLines = [], softSkillLines = []) {
  const logistics = [];
  const technical = [];
  const professional = extractDelimitedItems(softSkillLines);

  for (const item of extractDelimitedItems(skillLines)) {
    if (isTechnicalSkill(item)) {
      technical.push(item);
    } else {
      logistics.push(item);
    }
  }

  return {
    logistics: dedupe(logistics),
    technical: dedupe(technical),
    professional: dedupe(professional),
  };
}

function parseCertifications(lines = []) {
  const certifications = [];

  for (const line of lines) {
    if (!line.trim()) {
      continue;
    }

    const [left, date = ''] = line.split('|').map((part) => part.trim());

    if (!left) {
      continue;
    }

    const match = left.match(/^(.*?)(?:\s{2,})(.+)$/);
    const name = normalizeWhitespace(match ? match[1] : left);
    const issuer = normalizeWhitespace(match ? match[2] : '');

    certifications.push({
      name,
      issuer,
      date: normalizeWhitespace(date),
    });
  }

  return certifications;
}

function parseProjects(lines = [], previousProjects = []) {
  const projects = [];
  let currentProject = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (/^\d+\.\s+/.test(line)) {
      if (currentProject) {
        projects.push(finalizeProject(currentProject, previousProjects));
      }

      const header = line.replace(/^\d+\.\s+/, '');
      const [title, subtitle = ''] = splitOnce(header, ' - ');

      currentProject = {
        title: normalizeWhitespace(title),
        subtitle: normalizeWhitespace(subtitle),
        points: [],
      };
      continue;
    }

    if (!currentProject) {
      continue;
    }

    if (isBulletLine(line)) {
      currentProject.points.push(stripBullet(line));
    } else if (currentProject.points.length > 0) {
      currentProject.points[currentProject.points.length - 1] = `${currentProject.points[currentProject.points.length - 1]} ${normalizeWhitespace(line)}`.trim();
    }
  }

  if (currentProject) {
    projects.push(finalizeProject(currentProject, previousProjects));
  }

  return projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, '0'),
  }));
}

function finalizeProject(project, previousProjects) {
  const matchedPrevious = findMatchingProject(project, previousProjects);

  return {
    number: matchedPrevious?.number ?? '01',
    type: matchedPrevious?.type ?? deriveProjectType(project.title),
    title: project.title,
    subtitle: project.subtitle,
    description: project.points[0] ?? matchedPrevious?.description ?? '',
    tags: matchedPrevious?.tags ?? deriveProjectTags(project.title),
    points: project.points.length > 0 ? project.points : matchedPrevious?.points ?? [],
  };
}

function parseBulletList(lines = []) {
  const items = [];

  for (const line of lines) {
    if (isBulletLine(line)) {
      items.push(stripBullet(line));
      continue;
    }

    if (items.length > 0) {
      items[items.length - 1] = `${items[items.length - 1]} ${normalizeWhitespace(line)}`.trim();
    }
  }

  return items;
}

function mergeProfiles(previousProfile, parsedProfile) {
  return {
    ...previousProfile,
    ...pickDefined(parsedProfile),
    name: keepString(parsedProfile.name, previousProfile.name),
    headline: keepString(parsedProfile.headline, previousProfile.headline),
    location: keepString(parsedProfile.location, previousProfile.location),
    phone: keepString(parsedProfile.phone, previousProfile.phone),
    email: keepString(parsedProfile.email, previousProfile.email),
    linkedin: keepString(parsedProfile.linkedin, previousProfile.linkedin),
    github: keepString(parsedProfile.github, previousProfile.github),
    about: keepString(parsedProfile.about, previousProfile.about),
    interests: keepArray(parsedProfile.interests, previousProfile.interests),
    skills: {
      logistics: keepArray(parsedProfile.skills.logistics, previousProfile.skills?.logistics ?? []),
      technical: keepArray(parsedProfile.skills.technical, previousProfile.skills?.technical ?? []),
      professional: keepArray(parsedProfile.skills.professional, previousProfile.skills?.professional ?? []),
    },
    education: keepArray(parsedProfile.education, previousProfile.education),
    experience: keepArray(parsedProfile.experience, previousProfile.experience),
    internships: keepArray(parsedProfile.internships, previousProfile.internships),
    certifications: keepArray(parsedProfile.certifications, previousProfile.certifications),
    projects: keepArray(parsedProfile.projects, previousProfile.projects),
    achievements: keepArray(parsedProfile.achievements, previousProfile.achievements),
    resume: '/assets/Mohamed-Jiyath-Resume.pdf',
  };
}

function renderGeneratedProfile(profile) {
  return `// AUTO-GENERATED FILE
// Do not manually edit.
// Update public/assets/Mohamed-Jiyath-Resume.pdf instead.

export const profile = ${JSON.stringify(profile, null, 2)};

export default profile;
`;
}

function splitTrailingPeriod(line) {
  const normalized = line.replace(/\s+/g, ' ').trim();
  const match = normalized.match(dateRangePattern);

  if (!match) {
    return null;
  }

  return {
    prefix: match[1].trim(),
    period: match[2].trim(),
  };
}

function joinSectionText(lines = []) {
  return normalizeWhitespace(lines.join(' '));
}

function extractDelimitedItems(lines = []) {
  return dedupe(
    lines
      .flatMap((line) => line.split('|'))
      .map((item) => normalizeWhitespace(item))
      .filter(Boolean)
      .map((item) => item.replace(/^- /, '').trim())
  );
}

function findMatchingProject(project, previousProjects = []) {
  const normalizedTitle = normalizeForLookup(project.title);

  return previousProjects.find((entry) => normalizeForLookup(entry.title) === normalizedTitle) ?? null;
}

function deriveProjectType(title) {
  const normalized = normalizeForLookup(title);

  if (normalized.includes('inventory')) {
    return 'INVENTORY OPERATIONS';
  }

  if (normalized.includes('shipment') || normalized.includes('documentation')) {
    return 'SHIPPING DOCUMENTATION';
  }

  return 'SELECTED WORK';
}

function deriveProjectTags(title) {
  const normalized = normalizeForLookup(title);

  if (normalized.includes('inventory')) {
    return ['Inventory system'];
  }

  if (normalized.includes('shipment') || normalized.includes('documentation')) {
    return ['Shipment tracking'];
  }

  return [];
}

function isTechnicalSkill(skill) {
  return /(excel|word|powerpoint|power point|ms |microsoft |python|sql|mongodb|tableau|power bi|github|react|typescript|javascript|node)/i.test(skill);
}

function normalizeHeading(line) {
  return line.toUpperCase().replace(/[^A-Z ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeWhitespace(value) {
  return value.replace(/\u00e2\u20ac\u00a2/g, ' ').replace(/[\u25cf\u2022]/gu, ' ').replace(/\s+/g, ' ').trim();
}

function normalizePeriod(period) {
  return normalizeWhitespace(period).replace(/\s*-\s*/g, ' - ');
}

function ensureHttps(url) {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function toTitleCase(value) {
  if (!value) {
    return '';
  }

  return value
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function splitOnce(value, separator) {
  const index = value.indexOf(separator);

  if (index === -1) {
    return [value];
  }

  return [value.slice(0, index), value.slice(index + separator.length)];
}

function normalizeForLookup(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function isBulletLine(line) {
  return /^- /.test(line);
}

function stripBullet(line) {
  return normalizeWhitespace(line.replace(/^- /, ''));
}

function keepString(nextValue, previousValue) {
  return nextValue && nextValue.trim() ? nextValue : previousValue ?? '';
}

function keepArray(nextValue, previousValue) {
  return Array.isArray(nextValue) && nextValue.length > 0 ? nextValue : previousValue ?? [];
}

function pickDefined(value) {
  return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined));
}

function dedupe(items) {
  return [...new Set(items.filter(Boolean))];
}
