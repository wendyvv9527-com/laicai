import { FortuneLot } from '../types/temple';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';
  for (const ch of chars) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadFortuneCard(
  lot: FortuneLot,
  wishText: string,
  wishCategoryLabel: string
): void {
  const width = 1080;
  const height = 1520;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background rice-paper gradient
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#F7EEDC');
  bg.addColorStop(0.5, '#F2E5CB');
  bg.addColorStop(1, '#E6D4B2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle top/bottom lacquer bands
  ctx.fillStyle = '#2B1A13';
  ctx.fillRect(0, 0, width, 46);
  ctx.fillRect(0, height - 46, width, 46);

  // Outer vermilion & gold double border
  ctx.strokeStyle = '#9E2A22';
  ctx.lineWidth = 4;
  ctx.strokeRect(52, 84, width - 104, height - 168);

  ctx.strokeStyle = '#B8893A';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66, 98, width - 132, height - 196);

  // Corner ornaments
  const corners: [number, number, number, number][] = [
    [52, 84, 1, 1],
    [width - 52, 84, -1, 1],
    [52, height - 84, 1, -1],
    [width - 52, height - 84, -1, -1],
  ];
  ctx.strokeStyle = '#9E2A22';
  ctx.lineWidth = 3;
  corners.forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + 36 * sy);
    ctx.lineTo(x + 36 * sx, y + 36 * sy);
    ctx.lineTo(x + 36 * sx, y);
    ctx.stroke();
  });

  // Header kicker
  ctx.fillStyle = '#7A5428';
  ctx.font = '600 28px "Noto Serif SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText('城隍庙 · 财神殿灵签', width / 2, 168);

  // Divider line
  ctx.strokeStyle = 'rgba(158, 42, 34, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(280, 198);
  ctx.lineTo(width - 280, 198);
  ctx.stroke();

  // Sign number & grade seal
  ctx.fillStyle = '#1E1612';
  ctx.font = '400 72px "Ma Shan Zheng", "KaiTi", "Noto Serif SC", serif';
  ctx.fillText(lot.numeral, width / 2, 294);

  // Vermilion seal stamp
  const sealX = width / 2 + 190;
  const sealY = 230;
  ctx.save();
  ctx.translate(sealX, sealY);
  ctx.rotate(-0.08);
  ctx.fillStyle = '#B52B23';
  ctx.fillRect(-10, -10, 114, 58);
  ctx.strokeStyle = '#F7EEDC';
  ctx.lineWidth = 2;
  ctx.strokeRect(-4, -4, 102, 46);
  ctx.fillStyle = '#FBF4E4';
  ctx.font = '700 28px "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText(lot.grade, 47, 29);
  ctx.restore();

  // Lot Title
  ctx.fillStyle = '#8C1E18';
  ctx.font = '600 36px "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText(lot.title, width / 2, 368);

  // Poem box with hairline frame
  const poemTop = 416;
  const poemHeight = 290;
  ctx.fillStyle = 'rgba(255, 250, 238, 0.58)';
  ctx.fillRect(140, poemTop, width - 280, poemHeight);
  ctx.strokeStyle = 'rgba(184, 137, 58, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(140, poemTop, width - 280, poemHeight);

  ctx.fillStyle = '#1E1612';
  ctx.font = '600 44px "Noto Serif SC", "Songti SC", serif';
  lot.poem.forEach((line, idx) => {
    ctx.fillText(line, width / 2, poemTop + 72 + idx * 62);
  });

  // Meaning section
  let cursorY = poemTop + poemHeight + 68;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#9E2A22';
  ctx.font = '700 26px "Noto Serif SC", serif';
  ctx.fillText('解曰', 140, cursorY);

  cursorY += 44;
  ctx.fillStyle = '#2A1F18';
  ctx.font = '400 27px "Noto Serif SC", serif';
  const meaningLines = wrapText(ctx, lot.meaning, width - 280);
  meaningLines.forEach((line) => {
    ctx.fillText(line, 140, cursorY);
    cursorY += 42;
  });

  // Divider
  cursorY += 22;
  ctx.strokeStyle = 'rgba(122, 84, 40, 0.25)';
  ctx.beginPath();
  ctx.moveTo(140, cursorY);
  ctx.lineTo(width - 140, cursorY);
  ctx.stroke();

  // Four aspects
  cursorY += 48;
  const aspects: [string, string][] = [
    ['财运', lot.wealth],
    ['事业', lot.career],
    ['和合', lot.love],
    ['平安', lot.health],
  ];
  aspects.forEach(([label, text]) => {
    ctx.fillStyle = '#8C1E18';
    ctx.font = '700 24px "Noto Serif SC", serif';
    ctx.fillText(label, 140, cursorY);
    ctx.fillStyle = '#36281F';
    ctx.font = '400 24px "Noto Serif SC", serif';
    const lines = wrapText(ctx, text, width - 360);
    lines.forEach((l, li) => {
      ctx.fillText(l, 224, cursorY + li * 34);
    });
    cursorY += Math.max(lines.length * 34, 38) + 16;
  });

  // Advice box
  cursorY += 16;
  ctx.fillStyle = 'rgba(184, 137, 58, 0.14)';
  const adviceLines = wrapText(ctx, `开运锦囊：${lot.advice}`, width - 330);
  const adviceBoxH = adviceLines.length * 36 + 38;
  ctx.fillRect(140, cursorY, width - 280, adviceBoxH);
  ctx.fillStyle = '#5C3C1A';
  ctx.font = '600 24px "Noto Serif SC", serif';
  adviceLines.forEach((l, li) => {
    ctx.fillText(l, 168, cursorY + 42 + li * 36);
  });

  // User wish echo
  cursorY += adviceBoxH + 46;
  if (wishText.trim()) {
    ctx.fillStyle = '#7A5428';
    ctx.font = '400 22px "Noto Serif SC", serif';
    ctx.fillText(`祈愿（${wishCategoryLabel}）`, 140, cursorY);
    cursorY += 34;
    ctx.fillStyle = '#3D2E23';
    ctx.font = '400 23px "Noto Serif SC", serif';
    const wishLines = wrapText(ctx, wishText.trim(), width - 280).slice(0, 2);
    wishLines.forEach((wl) => {
      ctx.fillText(wl, 140, cursorY);
      cursorY += 32;
    });
  }

  // Footer meta
  const dateStr = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7A5428';
  ctx.font = '400 22px "Noto Serif SC", serif';
  ctx.fillText(
    `利方：${lot.luckyDirection}  ·  吉色：${lot.luckyColor}  ·  ${dateStr}`,
    width / 2,
    height - 118
  );

  // Trigger download
  const link = document.createElement('a');
  link.download = `城隍庙财神灵签-${lot.numeral}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
