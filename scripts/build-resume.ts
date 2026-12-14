import { writeFileSync } from "node:fs";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { education, experience, highlights, resumeFile, summary } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { socialLinks } from "../src/data/social";

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;

const ink = rgb(0.08, 0.08, 0.12);
const muted = rgb(0.28, 0.28, 0.34);
const rule = rgb(0.75, 0.75, 0.8);
const accent = rgb(0.32, 0.02, 0.62);

function plain(text: string): string {
  return text
    .replaceAll("–", "-")
    .replaceAll("—", " - ")
    .replaceAll("’", "'")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("…", "...")
    .replaceAll("·", "|");
}

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = plain(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.length > 0 ? lines : [""];
}

type Cursor = { page: PDFPage; y: number };

async function main() {
  const doc = await PDFDocument.create();
  doc.setTitle("Andrew Kim Joseph - Resume");
  doc.setAuthor("Andrew Kim Joseph");
  doc.setSubject("Resume generated from andrewkimjoseph.com portfolio content");

  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const cursor: Cursor = {
    page: doc.addPage([PAGE_W, PAGE_H]),
    y: PAGE_H - MARGIN,
  };

  function newPage() {
    cursor.page = doc.addPage([PAGE_W, PAGE_H]);
    cursor.y = PAGE_H - MARGIN;
  }

  function ensure(height: number) {
    if (cursor.y - height < MARGIN) newPage();
  }

  function gap(amount: number) {
    cursor.y -= amount;
  }

  function drawLines(
    lines: string[],
    face: PDFFont,
    size: number,
    color = ink,
    leading = size + 3,
  ) {
    for (const line of lines) {
      ensure(leading);
      cursor.page.drawText(line, { x: MARGIN, y: cursor.y - size, size, font: face, color });
      cursor.y -= leading;
    }
  }

  function heading(label: string) {
    ensure(28);
    gap(12);
    cursor.page.drawText(label.toUpperCase(), {
      x: MARGIN,
      y: cursor.y - 11,
      size: 11,
      font: bold,
      color: accent,
    });
    cursor.y -= 16;
    cursor.page.drawLine({
      start: { x: MARGIN, y: cursor.y },
      end: { x: PAGE_W - MARGIN, y: cursor.y },
      thickness: 0.6,
      color: rule,
    });
    gap(10);
  }

  cursor.page.drawText("Andrew Kim Joseph", {
    x: MARGIN,
    y: cursor.y - 22,
    size: 22,
    font: bold,
    color: ink,
  });
  cursor.y -= 28;

  drawLines(["Founder and builder, CNV Labs KO XYZ Limited  |  Kenya"], font, 10, muted, 14);

  const contact = [
    socialLinks.email,
    "github.com/andrewkimjoseph",
    "linkedin.com/in/andrew-kim-joseph",
    socialLinks.cnv.replace("https://", ""),
  ].join("   ");
  drawLines(wrap(contact, font, 9, CONTENT_W), font, 9, muted, 12);

  heading("Summary");
  drawLines(wrap(summary, font, 10, CONTENT_W), font, 10, ink, 14);

  heading("Experience");
  for (const item of experience) {
    ensure(36);
    cursor.page.drawText(plain(item.role), {
      x: MARGIN,
      y: cursor.y - 11,
      size: 11,
      font: bold,
      color: ink,
    });
    const period = plain(item.period);
    const periodW = font.widthOfTextAtSize(period, 9);
    cursor.page.drawText(period, {
      x: PAGE_W - MARGIN - periodW,
      y: cursor.y - 10,
      size: 9,
      font,
      color: muted,
    });
    cursor.y -= 15;
    drawLines([plain(item.org)], font, 10, accent, 13);
    drawLines(wrap(item.desc, font, 10, CONTENT_W), font, 10, ink, 13);
    gap(6);
  }

  heading("Selected work");
  const featured = projects.filter((project) => project.featured);
  for (const project of featured) {
    ensure(32);
    cursor.page.drawText(plain(project.name), {
      x: MARGIN,
      y: cursor.y - 11,
      size: 11,
      font: bold,
      color: ink,
    });
    cursor.y -= 14;
    drawLines([plain(`${project.role}  |  ${project.year}`)], font, 9, muted, 12);
    drawLines(wrap(project.tagline, font, 10, CONTENT_W), font, 10, ink, 13);
    if (project.url) {
      drawLines([project.url], font, 9, accent, 12);
    }
    gap(4);
  }

  const also = projects
    .filter((project) => !project.featured)
    .map((project) => project.name)
    .join(", ");
  drawLines(wrap(`Also: ${also}.`, font, 10, CONTENT_W), font, 10, ink, 13);

  heading("Education");
  for (const item of education) {
    ensure(28);
    cursor.page.drawText(plain(item.accomplishment), {
      x: MARGIN,
      y: cursor.y - 11,
      size: 11,
      font: bold,
      color: ink,
    });
    const yearW = font.widthOfTextAtSize(item.year, 9);
    cursor.page.drawText(item.year, {
      x: PAGE_W - MARGIN - yearW,
      y: cursor.y - 10,
      size: 9,
      font,
      color: muted,
    });
    cursor.y -= 15;
    drawLines([plain(item.institution)], font, 10, muted, 13);
    gap(4);
  }

  heading("Highlights");
  for (const item of highlights) {
    drawLines(wrap(`-  ${item}`, font, 10, CONTENT_W), font, 10, ink, 13);
  }

  const bytes = await doc.save();
  const out = new URL(`../public/${resumeFile.filename}`, import.meta.url);
  writeFileSync(out, bytes);
  console.log(`Wrote ${out.pathname} (${bytes.length} bytes, ${doc.getPageCount()} pages)`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
