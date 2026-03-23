import React from 'react';

const QuoteResult = ({ quote, onBack, onDownloadPDF }) => {
  if (!quote) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">견적 결과</h2>
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 transition-colors"
        >
          ← 새 견적 요청
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">서비스 유형</span>
          <span className="font-medium text-gray-800">{quote.serviceTypeName}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">요구사항</span>
          <span className="font-medium text-gray-800 text-right max-w-xs">{quote.requirements}</span>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">상세 금액</h3>

        {quote.breakdown.map((item, index) => (
          <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
            <div>
              <span className="font-medium text-gray-700">{item.name}</span>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
            <span className="font-semibold text-gray-800">
              ₩{item.amount.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 rounded-lg p-4 mt-4">
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-gray-800">총 예상 금액</span>
          <span className="text-2xl font-bold text-blue-600">
            ₩{quote.total.toLocaleString()}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-2 text-center">
          * 위 견적은 예상 금액이며, 실제 비용은 상담 후 달라질 수 있습니다.
        </p>
      </div>

      <button
        onClick={onDownloadPDF}
        className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        PDF 다운로드
      </button>
    </div>
  );
};

export default QuoteResult;
