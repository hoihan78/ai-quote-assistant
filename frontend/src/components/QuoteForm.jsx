import React, { useState } from 'react';

const QuoteForm = ({ onSubmit }) => {
  const [serviceType, setServiceType] = useState('');
  const [requirements, setRequirements] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ serviceType, requirements });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">견적 요청</h2>

      <div className="space-y-2">
        <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700">
          서비스 유형
        </label>
        <select
          id="serviceType"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        >
          <option value="">선택해주세요</option>
          <option value="web-development">웹 개발</option>
          <option value="app-development">앱 개발</option>
          <option value="design">디자인</option>
          <option value="printing">인쇄</option>
          <option value="marketing">마케팅</option>
          <option value="consulting">컨설팅</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="requirements" className="block text-sm font-medium text-gray-700">
          요구사항
        </label>
        <textarea
          id="requirements"
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="프로젝트에 대한 상세 요구사항을 입력해주세요..."
          rows="6"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        견적 요청하기
      </button>
    </form>
  );
};

export default QuoteForm;
