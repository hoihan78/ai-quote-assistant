# AI 견적비서

AI 견적비서는 고객 문의 내용을 바탕으로 IT/개발 견적 초안을 빠르게 생성하는 서비스입니다. 복잡한 요구사항을 입력하면 AI가 기능 항목, 예상 비용, 일정, 가정사항, 리스크, 추천 기술 스택까지 구조화된 형태로 정리해 줍니다.

현재 프로젝트는 다음과 같은 구조로 구성되어 있습니다.

- **Frontend**: React + Vite 기반 웹 앱
- **Backend**: Node.js + Express 기반 API 서버
- **AI 분석 엔진**: OpenAI API를 이용한 견적 초안 생성

---

## 개요

영업팀, 에이전시, SI/SM 기업, 프리랜서 개발자에게 가장 번거로운 일 중 하나는 고객의 모호한 문의를 빠르게 견적 가능한 형태로 정리하는 것입니다.

AI 견적비서는 이런 과정을 자동화합니다.

- 고객 문의를 분석해 요구사항을 구조화하고
- 작업 항목별 예상 비용과 소요일을 제안하며
- 프로젝트 진행 시 필요한 가정과 리스크를 함께 정리합니다

즉, 단순한 챗봇이 아니라 **실무형 견적 초안 생성 도구**를 목표로 합니다.

---

## 기능

### 1. 고객 문의 분석
- 자유 형식의 문의 텍스트 입력 가능
- 개발 범위 중심으로 자동 해석
- 요구사항을 이해하기 쉬운 요약으로 정리

### 2. 견적 항목 자동 생성
- 기능/작업 단위별 항목 분리
- 각 항목별 설명 제공
- 항목별 예상 비용(원화) 계산
- 항목별 예상 작업 일수 산정

### 3. 프로젝트 리스크 및 가정 정리
- 누락된 정보에 대한 가정 정리
- 일정/요구사항/외부 연동 관련 리스크 제시
- 협의가 필요한 포인트를 빠르게 파악 가능

### 4. 일정 제안
- 주차별 타임라인 초안 생성
- 프로젝트 시작 전 대략적인 일정 감 파악 가능

### 5. 추천 기술 스택 제안
- 프로젝트 성격에 맞는 기술 스택 추천
- 웹, 앱, 백오피스, API 등 상황별 확장 가능

### 6. PDF 견적서 생성 준비
- API 코드상 PDF 생성 옵션이 설계되어 있음
- 다만 현재 기준으로는 `pdfGenerator.js` 파일이 없어 실제 PDF 생성 기능은 **미완성 상태**입니다

---

## 설치 방법

### 사전 요구사항
- Node.js 18 이상 권장
- npm 사용 가능 환경
- OpenAI API Key

### 1. 프로젝트 클론
```bash
git clone <repository-url>
cd ai-quote-assistant
```

### 2. 백엔드 설치
```bash
cd backend
npm install
```

### 3. 프론트엔드 설치
```bash
cd ../frontend
npm install
```

### 4. 환경 변수 설정
`backend` 폴더에 `.env` 파일을 생성합니다.

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o
PORT=3001
```

#### 환경 변수 설명
- `OPENAI_API_KEY`: OpenAI API 인증 키
- `OPENAI_MODEL`: 사용할 모델명, 기본값은 `gpt-4o`
- `PORT`: 백엔드 서버 포트, 기본값은 `3001`

---

## 실행 방법

### 1. 백엔드 실행
현재 `backend/package.json`에는 실행 스크립트가 정의되어 있지 않으므로 아래처럼 직접 실행합니다.

```bash
cd backend
node server.js
```

정상 실행 시 예시:
```bash
✅ Backend server listening on port 3001
```

### 2. 프론트엔드 실행
```bash
cd frontend
npm run dev
```

기본적으로 Vite 개발 서버가 실행됩니다.

### 3. 프론트엔드 빌드
```bash
cd frontend
npm run build
```

### 4. 프론트엔드 미리보기
```bash
cd frontend
npm run preview
```

---

## API 명세

현재 백엔드에서 확인되는 API는 아래와 같습니다.

### 1. 상태 확인
#### `GET /health`
서버 상태를 확인합니다.

**Response**
```json
{
  "status": "ok",
  "service": "ai-quote-assistant-backend",
  "timestamp": "2026-03-23T14:00:00.000Z"
}
```

---

### 2. 견적 분석
#### `POST /api/analyze-quote`
고객 문의를 분석해 견적 초안을 생성합니다.

**Request Body**
```json
{
  "inquiry": "쇼핑몰 웹사이트와 관리자 페이지를 만들고 싶습니다. 결제 기능과 회원가입이 필요합니다.",
  "options": {
    "generatePdf": false,
    "companyName": "에이전시명",
    "pdfTitle": "쇼핑몰 구축 견적서"
  }
}
```

#### 필드 설명
- `inquiry` **(string, 필수)**: 고객 문의 원문
- `options` **(object, 선택)**: 분석 옵션
  - `generatePdf` **(boolean)**: PDF 응답 여부
  - `companyName` **(string)**: PDF 문서용 회사명
  - `pdfTitle` **(string)**: PDF 문서 제목

> 참고: 현재 코드상 `generatePdf: true` 옵션은 존재하지만, 실제 PDF 생성 모듈이 누락되어 있어 정상 동작하지 않을 가능성이 높습니다.

**JSON 응답 예시**
```json
{
  "success": true,
  "data": {
    "summary": "쇼핑몰 구축을 위한 기본 기능과 운영자 관리 기능이 필요한 프로젝트입니다.",
    "items": [
      {
        "name": "회원가입/로그인",
        "description": "이메일 기반 회원가입 및 로그인 기능 구현",
        "estimatedCostKRW": 1200000,
        "estimatedDays": 3
      },
      {
        "name": "상품 목록 및 상세 페이지",
        "description": "상품 탐색과 상세 조회 기능 구현",
        "estimatedCostKRW": 1800000,
        "estimatedDays": 5
      }
    ],
    "totalEstimateKRW": 3000000,
    "assumptions": [
      "디자인 시안은 별도 제공된다고 가정합니다."
    ],
    "risks": [
      "외부 결제사 연동 일정에 따라 전체 일정이 지연될 수 있습니다."
    ],
    "timeline": [
      "1주차: 요구사항 정리 및 화면 설계",
      "2주차: 핵심 기능 개발",
      "3주차: 관리자 기능 및 테스트"
    ],
    "recommendedTechStack": [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "raw": {}
  }
}
```

**에러 응답 예시**

- 잘못된 요청
```json
{
  "error": "INVALID_REQUEST",
  "message": "inquiry(문자열) 필드는 필수입니다."
}
```

- 서버 오류
```json
{
  "error": "INTERNAL_SERVER_ERROR",
  "message": "견적 분석 중 오류가 발생했습니다."
}
```

---

## 현재 구현 상태 메모

이 프로젝트는 기본 골격은 갖춰져 있지만, 아직 일부는 초기 단계입니다.

### 확인된 상태
- 프론트엔드는 기본 Vite 템플릿에서 크게 확장되지 않은 상태
- 백엔드는 견적 분석 API가 구현되어 있음
- OpenAI 연동 로직 존재
- 견적 결과 정규화 로직 존재

### 미완성 또는 보완 필요 항목
- `backend/services/pdfGenerator.js` 누락
- `backend/package.json`에 실행 스크립트 없음
- 프론트엔드와 백엔드 실제 연동 UI 미구현
- 인증/로그인, 사용량 관리, 관리자 기능 없음
- 요금제/결제 시스템 미구현

---

## 추천 개선 사항

### 단기
- 백엔드 실행 스크립트 추가
- PDF 생성 모듈 구현
- 프론트엔드 입력 폼 및 결과 화면 개발
- API 에러 처리 UX 개선

### 중기
- 사용자 계정 시스템
- 견적 이력 저장
- PDF/엑셀 다운로드
- 고객사별 템플릿 기능

### 장기
- CRM 연동
- 팀 협업 기능
- 승인 워크플로우
- 결제 및 구독 기능

---

## 기술 스택

### Frontend
- React 19
- Vite 8
- ESLint

### Backend
- Node.js
- Express 5
- CORS
- dotenv
- OpenAI SDK
- PDFKit

---

## 라이선스

현재 `package.json` 기준 백엔드는 ISC 라이선스로 설정되어 있습니다.

---

## 한 줄 소개

**AI 견적비서 = 고객 문의를 실무형 개발 견적 초안으로 바꿔주는 B2B AI 도구**
