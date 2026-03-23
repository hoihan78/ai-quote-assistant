require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { analyzeQuote } = require('./services/quoteAnalyzer');
const { generateQuotePdf } = require('./services/pdfGenerator');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ai-quote-assistant-backend',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/analyze-quote', async (req, res) => {
  try {
    const { inquiry, options = {} } = req.body || {};

    if (!inquiry || typeof inquiry !== 'string') {
      return res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'inquiry(문자열) 필드는 필수입니다.',
      });
    }

    const analysis = await analyzeQuote(inquiry, options);

    if (options.generatePdf) {
      const pdfBuffer = await generateQuotePdf(analysis, {
        title: options.pdfTitle || 'AI 견적서',
        companyName: options.companyName || 'AI 견적비서',
      });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'inline; filename="quote.pdf"');
      return res.send(pdfBuffer);
    }

    return res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('[analyze-quote] error:', error);
    return res.status(500).json({
      error: 'INTERNAL_SERVER_ERROR',
      message: error.message || '견적 분석 중 오류가 발생했습니다.',
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    error: 'NOT_FOUND',
    message: '요청한 경로를 찾을 수 없습니다.',
  });
});

app.listen(PORT, () => {
  console.log(`✅ Backend server listening on port ${PORT}`);
});
