const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

function findKoreanFontPath() {
  const candidates = [
    process.env.KOREAN_FONT_PATH,
    '/mnt/c/Windows/Fonts/malgun.ttf',
    '/usr/share/fonts/truetype/nanum/NanumGothic.ttf',
    '/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc',
    '/System/Library/Fonts/AppleSDGothicNeo.ttc',
  ].filter(Boolean);

  return candidates.find((fontPath) => fs.existsSync(fontPath)) || null;
}

function currency(n) {
  return `${Number(n || 0).toLocaleString('ko-KR')}원`;
}

function generateQuotePdf(analysis, meta = {}) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const buffers = [];

    doc.on('data', (chunk) => buffers.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', reject);

    const fontPath = findKoreanFontPath();
    if (fontPath) {
      doc.font(fontPath);
    }

    const title = meta.title || '견적서';
    const companyName = meta.companyName || '회사명';

    doc.fontSize(22).text(title, { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(12).text(companyName, { align: 'center' });
    doc.moveDown(1);

    doc.fontSize(10).text(`작성일: ${new Date().toLocaleDateString('ko-KR')}`, {
      align: 'right',
    });

    doc.moveDown(1);
    doc.fontSize(14).text('1) 견적 요약', { underline: true });
    doc.moveDown(0.4);
    doc.fontSize(11).text(analysis.summary || '-');

    doc.moveDown(1);
    doc.fontSize(14).text('2) 상세 항목', { underline: true });
    doc.moveDown(0.4);

    (analysis.items || []).forEach((item, idx) => {
      doc
        .fontSize(11)
        .text(`${idx + 1}. ${item.name} (${currency(item.estimatedCostKRW)}, ${item.estimatedDays}일)`);
      if (item.description) {
        doc.fontSize(10).fillColor('#555').text(`   - ${item.description}`);
        doc.fillColor('black');
      }
      doc.moveDown(0.3);
    });

    doc.moveDown(0.8);
    doc.fontSize(13).text(`총 견적: ${currency(analysis.totalEstimateKRW)}`, {
      align: 'right',
    });

    doc.moveDown(1);
    doc.fontSize(14).text('3) 일정(타임라인)', { underline: true });
    doc.moveDown(0.4);
    (analysis.timeline || []).forEach((t, idx) => {
      doc.fontSize(10).text(`- ${t.week || idx + 1}주차: ${t.description || JSON.stringify(t)}`);
    });

    doc.moveDown(1);
    doc.fontSize(14).text('4) 가정 및 리스크', { underline: true });
    doc.moveDown(0.4);

    doc.fontSize(11).text('가정');
    (analysis.assumptions || []).forEach((a) => doc.fontSize(10).text(`- ${a}`));

    doc.moveDown(0.5);
    doc.fontSize(11).text('리스크');
    (analysis.risks || []).forEach((r) => doc.fontSize(10).text(`- ${r}`));

    doc.moveDown(1);
    doc.fontSize(14).text('5) 권장 기술 스택', { underline: true });
    doc.moveDown(0.4);
    (analysis.recommendedTechStack || []).forEach((tech) =>
      doc.fontSize(10).text(`- ${tech}`),
    );

    if (!fontPath) {
      doc.moveDown(1);
      doc
        .fontSize(9)
        .fillColor('red')
        .text(
          '※ 한국어 폰트를 찾지 못했습니다. KOREAN_FONT_PATH 환경변수로 폰트 경로를 지정하세요.',
        );
    }

    doc.end();
  });
}

module.exports = {
  generateQuotePdf,
};
