# Cozy English Village — Vite 프로젝트

React + Vite + Tailwind CSS로 실행할 수 있도록 구성한 프로젝트입니다. 첫 진입 화면은 **마을** 탭으로 설정되어 있습니다.

## 실행 방법

Node.js 18 이상이 필요합니다.

```bash
# 1. 압축을 푼 프로젝트 폴더에서 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev
```

터미널에 표시되는 주소(기본값 `http://localhost:5173`)를 브라우저에서 여세요.

## 프로덕션 빌드

```bash
npm run build
npm run preview
```

빌드 결과는 `dist/` 폴더에 생성됩니다.

## 폴더 구성

```text
cozy-english-village-vite/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.cjs
├─ postcss.config.cjs
├─ src/
│  ├─ App.jsx       # 앱 및 기존 인터랙션
│  ├─ main.jsx      # React 진입점
│  └─ index.css     # Tailwind 및 전역 CSS
└─ README.md
```

## 이미지 및 폰트 관련

현재 캐릭터·배경 이미지는 원본 JSX에 연결된 Framer CDN URL을 그대로 사용합니다. 따라서 이미지가 보이려면 인터넷 연결이 필요합니다. 네트워크 정책, 원본 파일 이동 또는 CDN 접근 제한에 따라 이미지가 표시되지 않을 수 있습니다. 이 경우 `src/App.jsx` 상단의 `CATSOUP_ART` 객체에서 URL을 본인이 사용 권한을 확보한 로컬 이미지 경로로 교체하고, 이미지를 `public/images/`에 넣으면 됩니다.

폰트는 Google Fonts의 Jua와 Nunito를 사용하며, 연결이 되지 않으면 시스템 기본 폰트로 표시됩니다.

## 이미지 사용 권한

이 프로젝트는 제공된 원본 JSX에서 참조하던 고양이와 스프 관련 이미지를 연결합니다. 캐릭터·배경 이미지의 저작권 및 상표권은 권리자에게 있으며, 공개 배포·상업적 이용 전 별도 사용 허가를 확인하세요.

## 참고

- 시작 탭: `village` (URL hash로 `#room`, `#downtown`, `#vocab`, `#insights` 이동 가능)
- 주요 기능: 마을 탐험, 주민 대화, 낚시, 우체통, 퀘스트, 내 방 꾸미기, 단어장, 리포트, 모의 화상 면접
