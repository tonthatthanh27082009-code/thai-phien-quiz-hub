import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { knowledgeChapterSchema, knowledgeLessonPayloadSchema } from '../server/validation.js';
import { CHEMISTRY_CHAPTERS, CHEMISTRY_LESSONS_1_3 } from './seed-parts/chemistry-knowledge-1-3.js';
import { CHEMISTRY_LESSONS_4_5 } from './seed-parts/chemistry-knowledge-4-5.js';

const OUT_PATH = path.join(process.cwd(), 'data', 'seed-chemistry-knowledge.json');

function verifyLatexInText(text: string, label: string): string[] {
  const errors: string[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$') {
      const isDisplay = text[i + 1] === '$';
      const delim = isDisplay ? '$$' : '$';
      const start = i + delim.length;
      const end = text.indexOf(delim, start);
      if (end === -1) {
        errors.push(`${label}: Unclosed ${delim} starting at index ${i}`);
        break;
      }
      const expr = text.slice(start, end);
      try {
        katex.renderToString(expr, { displayMode: isDisplay, throwOnError: true, strict: false });
      } catch (err) {
        errors.push(
          `${label}: KaTeX error in "${expr}": ${err instanceof Error ? err.message : String(err)}`,
        );
      }
      i = end + delim.length;
    } else {
      i += 1;
    }
  }
  return errors;
}

function main(): void {
  const chapters = CHEMISTRY_CHAPTERS;
  const lessons = [...CHEMISTRY_LESSONS_1_3, ...CHEMISTRY_LESSONS_4_5];
  const errors: string[] = [];

  const chapterIds = new Set<string>();
  for (const ch of chapters) {
    const parsed = knowledgeChapterSchema.safeParse(ch);
    if (!parsed.success) {
      errors.push(`Chapter ${ch.id}: ${parsed.error.issues.map((i) => i.message).join('; ')}`);
    }
    chapterIds.add(ch.id);
    errors.push(...verifyLatexInText(ch.title, `${ch.id}.title`));
    errors.push(...verifyLatexInText(ch.description, `${ch.id}.description`));
  }

  const lessonIds = new Set<string>();
  for (const ls of lessons) {
    if (lessonIds.has(ls.id)) errors.push(`Duplicate lesson id: ${ls.id}`);
    lessonIds.add(ls.id);
    if (!chapterIds.has(ls.chapterId)) {
      errors.push(`Lesson ${ls.id}: missing chapterId ${ls.chapterId}`);
    }
    const parsed = knowledgeLessonPayloadSchema.safeParse(ls);
    if (!parsed.success) {
      errors.push(
        `Lesson ${ls.id}: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
      );
    }
    errors.push(...verifyLatexInText(ls.title, `${ls.id}.title`));
    errors.push(...verifyLatexInText(ls.summary, `${ls.id}.summary`));
    errors.push(...verifyLatexInText(ls.contentMd, `${ls.id}.contentMd`));
  }

  if (errors.length > 0) {
    console.error('CHEMISTRY KNOWLEDGE VALIDATION FAILED:\n' + errors.join('\n'));
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify({ chapters, lessons }, null, 2), 'utf8');

  console.log('CHEMISTRY KNOWLEDGE VERIFIED & WRITTEN:', {
    chapters: chapters.length,
    lessons: lessons.length,
    outPath: OUT_PATH,
  });
}

main();
