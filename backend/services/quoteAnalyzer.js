const OpenAI = require('openai');

const MODEL = process.env.OPENAI_MODEL || 'gpt-4o';

function buildPrompt(inquiry, options = {}) {
  return [
    '다음 고객 문의를 분석해서 IT/개발 견적서 초안을 JSON으로 만들어주세요.',
    '',
    '[요구사항]',
    '- 응답은 반드시 JSON만 반환',
    '- 총합(totalEstimateKRW)은 숫자',
    '- items는 배열이며 각 항목에 name, description, estimatedCostKRW, estimatedDays 포함',
    '- assumptions(가정), risks(리스크), timeline(주차별 일정), recommendedTechStack 포함',
    '',
    '[고객 문의]',
    inquiry,
    '',
    '[추가 옵션]',
    JSON.stringify(options, null, 2),
  ].join('\n');
}

function normalizeResult(parsed) {
  const safeItems = Array.isArray(parsed.items) ? parsed.items : [];
  const normalizedItems = safeItems.map((item) => ({
    name: item.name || '미정 항목',
    description: item.description || '',
    estimatedCostKRW: Number(item.estimatedCostKRW) || 0,
    estimatedDays: Number(item.estimatedDays) || 0,
  }));

  const totalFromItems = normalizedItems.reduce(
    (sum, item) => sum + item.estimatedCostKRW,
    0,
  );

  return {
    summary: parsed.summary || '요청 내용을 기반으로 견적 항목을 생성했습니다.',
    items: normalizedItems,
    totalEstimateKRW: Number(parsed.totalEstimateKRW) || totalFromItems,
    assumptions: Array.isArray(parsed.assumptions) ? parsed.assumptions : [],
    risks: Array.isArray(parsed.risks) ? parsed.risks : [],
    timeline: Array.isArray(parsed.timeline) ? parsed.timeline : [],
    recommendedTechStack: Array.isArray(parsed.recommendedTechStack)
      ? parsed.recommendedTechStack
      : [],
    raw: parsed,
  };
}

async function analyzeQuote(inquiry, options = {}) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY가 설정되지 않았습니다.');
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const completion = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content:
          '너는 한국어 IT 개발 견적 분석 전문가야. 현실적인 개발 범위/일정/비용을 작성하고 반드시 JSON으로만 답해.',
      },
      {
        role: 'user',
        content: buildPrompt(inquiry, options),
      },
    ],
    temperature: 0.4,
  });

  const text = completion.choices?.[0]?.message?.content;

  if (!text) {
    throw new Error('GPT 응답이 비어 있습니다.');
  }

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    throw new Error(`GPT JSON 파싱 실패: ${error.message}`);
  }

  return normalizeResult(parsed);
}

module.exports = {
  analyzeQuote,
};
