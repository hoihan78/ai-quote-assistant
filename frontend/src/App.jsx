import { useState } from 'react';
import QuoteForm from './components/QuoteForm';
import QuoteResult from './components/QuoteResult';
import { submitQuoteRequest, downloadQuotePDF } from './api/quoteApi';
import './App.css';

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await submitQuoteRequest(formData);

      if (response.success) {
        setQuote(response.data);
      } else {
        setError(response.error);
      }
    } catch (err) {
      setError('서버 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!quote) return;

    try {
      const response = await downloadQuotePDF(quote.id || 'quote');

      if (response.success) {
        alert('PDF 다운로드가 시작되었습니다!');
      }
    } catch (err) {
      alert('PDF 다운로드에 실패했습니다.');
    }
  };

  const handleBack = () => {
    setQuote(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">AI 견적비서</h1>
          <p className="text-gray-600">프로젝트 견적을 쉽고 빠르게 받아보세요</p>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">견적을 계산 중입니다...</p>
          </div>
        ) : quote ? (
          <QuoteResult
            quote={quote}
            onBack={handleBack}
            onDownloadPDF={handleDownloadPDF}
          />
        ) : (
          <QuoteForm onSubmit={handleSubmit} />
        )}

        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2026 AI 견적비서. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
