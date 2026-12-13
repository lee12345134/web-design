# Cozy English Village 🐾

숲속 고양이 마을에서 영어를 배우는 모바일 웹앱입니다. (React + Vite + Tailwind CSS)

- **Village**: 시간대(새벽·낮·노을·밤)에 맞춰 바뀌는 마을 지도, AI 주민과 대화, 낚시·숲 채집 미니게임, 매일 오는 편지에 답장하고 첨삭받기
- **Home**: 내 고양이 꾸미기·옷장·방 꾸미기(코인으로 구매), 해외 기업 화상 면접 (AI 면접관 + 답변 리포트), 오늘의 퀘스트
- **Downtown**: OPIc 모의시험 (AI 코치 피드백), 비자 인터뷰 (친절/압박 모드)
- **Word Museum**: 사진 속 영어 단어 자동 등록(AI), 직접 단어 추가·삭제, 깜빡이 복습
- **Insights**: 실제 학습 시간(최근 7일), 말하기 기록, 코치 메모, 여권 스탬프, 배지
- 닉네임 설정, 원어민 음성(TTS), 마이크 음성 인식, 폰 홈 화면 앱(PWA), 오프라인 실행

## 내 기록은 어디에 저장되나요?
- 단어, 코인, 퀘스트, 스탬프, 학습 시간, 방 꾸미기, 닉네임은 **그 폰의 브라우저 안(localStorage)** 에 저장됩니다. 서버로 보내지 않아요.
- 학습 시간은 앱을 켜고 실제로 쓰는 동안만 셉니다. 1분 이상 쓴 날이 연속 학습 일수에 들어가요.
- 오늘의 퀘스트 4개는 매일 새로 시작하고, 다 끝내면 보너스 코인이 들어옵니다.
- 폰을 바꾸거나 브라우저 데이터를 지우면 기록이 사라질 수 있어요. **Home → 톱니바퀴(Settings) → Save a backup file**로 백업하고, 새 폰에서 **Restore from a backup**으로 되살리세요.
- 홈 화면에 추가한 앱과 Safari/Chrome 탭은 저장 공간이 따로일 수 있어요. 한 곳에서만 쓰는 걸 추천합니다.

## 로컬에서 실행

Node.js 18 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 배포용 결과물 → dist/
```

## 배포

### A. Vercel (추천: AI 기능까지 모두 동작)
1. [vercel.com](https://vercel.com) → **Add New… → Project** → 이 저장소 **Import** → **Deploy**
2. **Settings → Environment Variables**에 `ANTHROPIC_API_KEY` 추가 후 **Redeploy**
   - 키 발급: [console.anthropic.com](https://console.anthropic.com) (Anthropic 콘솔에서 월 사용 한도를 꼭 설정하세요)
   - 선택: `ANTHROPIC_MODEL` (기본값 `claude-haiku-5-5`)
3. 이후 main 브랜치에 올릴 때마다 자동 배포됩니다.

### B. GitHub Pages (무료, AI 기능 제외)
1. 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 설정
2. main 브랜치에 올리면 `.github/workflows/deploy.yml`이 자동으로 빌드·배포
3. 주소: `https://<아이디>.github.io/<저장소이름>/`

GitHub Pages는 정적 호스팅이라 `api/chat.js`(서버 함수)가 실행되지 않습니다.
그래서 AI 대화·사진 단어 인식·편지 첨삭·AI 피드백은 꺼지고 기본 대사와 간단한 팁으로 동작합니다. (음성 읽기, 마이크 받아쓰기, 기록 저장은 그대로 동작)

## 폰에서 앱처럼 쓰기
배포 주소를 폰에서 연 뒤 **홈 화면에 추가** (iPhone: Safari 공유 버튼 / Android: Chrome ⋮ 메뉴)
- 한 번 열고 나면 인터넷이 끊겨도 앱이 열립니다. (AI 기능은 인터넷이 필요해요)
- 마이크는 처음 쓸 때 허용을 눌러 주세요. 막았다면 브라우저 설정 → 사이트 설정에서 마이크를 다시 허용하면 됩니다.

## 폴더 구성
```
index.html               앱 진입점, 홈 화면 앱 설정
public/                  앱 아이콘, manifest, favicon, sw.js(오프라인)
src/App.jsx              앱 화면과 기능 전체
src/store.js             내 기록 저장 (코인, 단어, 퀘스트, 스탬프, 학습 시간, 백업)
src/prompts.js           AI 프롬프트 (앱과 서버가 함께 사용)
src/main.jsx, index.css  React 시작점, Tailwind
api/chat.js              Vercel 서버 함수 (Claude API 호출, 키는 서버에만 보관)
.github/workflows/       GitHub Pages 자동 배포
```

## 참고
- 캐릭터·소품·지도는 모두 직접 그린 SVG라 외부 이미지가 필요 없습니다.
- 닉네임은 브라우저(localStorage)에만 저장됩니다.
- API 서버 함수는 앱에서 쓰는 7가지 요청만 받고, 한 사람당 10분에 30번으로 제한됩니다.
