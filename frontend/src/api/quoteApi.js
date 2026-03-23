// Mock API for demonstration purposes
// In production, this would connect to your actual backend API

const serviceTypeMap = {
  'web-development': '웹 개발',
  'app-development': '앱 개발',
  'design': '디자인',
  'printing': '인쇄',
  'marketing': '마케팅',
  'consulting': '컨설팅',
};

const generateQuote = (serviceType, requirements) => {
  const basePrices = {
    'web-development': 2000000,
    'app-development': 3000000,
    'design': 800000,
    'printing': 500000,
    'marketing': 1500000,
    'consulting': 1000000,
  };

  const basePrice = basePrices[serviceType] || 1000000;

  // Generate breakdown based on service type
  const breakdowns = {
    'web-development': [
      { name: '기본 기능 개발', description: '핵심 기능 구현', amount: basePrice * 0.5 },
      { name: '디자인 작업', description: 'UI/UX 디자인', amount: basePrice * 0.25 },
      { name: '테스트 및 배포', description: 'QA 및 서비스 배포', amount: basePrice * 0.15 },
      { name: '문서화', description: '기술 문서 작성', amount: basePrice * 0.1 },
    ],
    'app-development': [
      { name: '기본 기능 개발', description: 'iOS/Android 앱 개발', amount: basePrice * 0.5 },
      { name: '디자인 작업', description: '앱 UI/UX 디자인', amount: basePrice * 0.25 },
      { name: '테스트 및 배포', description: '앱 스토어 배포', amount: basePrice * 0.15 },
      { name: '문서화', description: '기술 문서 작성', amount: basePrice * 0.1 },
    ],
    'design': [
      { name: '기본 디자인', description: '주요 디자인 작업', amount: basePrice * 0.5 },
      { name: '수정 작업', description: '디자인 수정 및 보완', amount: basePrice * 0.3 },
      { name: '원본 파일', description: '소스 파일 전달', amount: basePrice * 0.2 },
    ],
    'printing': [
      { name: '기본 인쇄', description: '주요 인쇄 작업', amount: basePrice * 0.6 },
      { name: '재료비', description: '용지 및 잉크', amount: basePrice * 0.3 },
      { name: '배송비', description: '배송 및 포장', amount: basePrice * 0.1 },
    ],
    'marketing': [
      { name: '마케팅 전략', description: '전략 수립', amount: basePrice * 0.3 },
      { name: '콘텐츠 제작', description: '광고 콘텐츠', amount: basePrice * 0.4 },
      { name: '관리 및 분석', description: '캠페인 관리', amount: basePrice * 0.3 },
    ],
    'consulting': [
      { name: '컨설팅', description: '전문가 상담', amount: basePrice * 0.6 },
      { name: '보고서 작성', description: '상세 분석 리포트', amount: basePrice * 0.4 },
    ],
  };

  const breakdown = breakdowns[serviceType] || [
    { name: '기본 서비스', description: '기본 제공 서비스', amount: basePrice },
  ];

  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);

  return {
    serviceType,
    serviceTypeName: serviceTypeMap[serviceType] || '기타',
    requirements,
    breakdown,
    total: Math.round(total),
  };
};

export const submitQuoteRequest = async (data) => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  try {
    const quote = generateQuote(data.serviceType, data.requirements);
    return {
      success: true,
      data: quote,
    };
  } catch (error) {
    return {
      success: false,
      error: '견적 생성에 실패했습니다. 다시 시도해주세요.',
    };
  }
};

export const downloadQuotePDF = async (quoteId) => {
  // Simulate PDF generation
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // In production, this would trigger a real PDF download
  console.log(`PDF downloaded for quote: ${quoteId}`);

  return {
    success: true,
    message: 'PDF 다운로드가 시작되었습니다.',
  };
};
