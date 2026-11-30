# 0원 저금통

돈을 안 쓴 날 "오늘 0원! 저금통에 넣기"를 누르면 가상 저금통이 차오르는 앱인토스 미니앱이에요.
실제 돈이 아니라 아낀 금액을 기록하는 앱이에요.

- appName: `zero-piggy`
- 기술: React 18 + TypeScript + Vite, 앱인토스 WebView SDK(`@apps-in-toss/web-framework`), TDS(`@toss/tds-mobile`)
- 저장: 서버 없이 기기 안에만 저장 (`Storage` API, 브라우저에서는 localStorage)

## 처음 한 번만: 내 컴퓨터에 준비하기

1. [Node.js](https://nodejs.org) LTS 버전을 설치해요.
2. 터미널에서 이 저장소를 받아요.
   ```bash
   git clone https://github.com/dodododode/zero-piggy.git
   cd zero-piggy
   npm install
   ```

## 화면 보면서 개발하기

```bash
npm run dev
```

터미널에 나오는 주소(예: http://localhost:5173)를 브라우저에서 열면 돼요.
오른쪽 아래 **AIT** 버튼은 토스 앱 기능을 흉내 내 주는 개발용 도구예요. 실제 앱에는 나오지 않아요.

## 토스 앱에 올릴 파일 만들기

```bash
npm run build
```

끝나면 폴더에 `zero-piggy.ait` 파일이 생겨요. 이 파일을 앱인토스 콘솔에 올리면 돼요.

## 폴더 구조

```
apps-in-toss.config.ts   앱인토스 설정 (appName 등)
src/
  App.tsx                화면 전환, 저장
  screens/               화면들 (처음 설정, 홈, 오늘은 썼어요, 달력, 설정)
  components/Piggy.tsx   저금통 캐릭터 (단계별 변신)
  lib/model.ts           기록 데이터, 금액·연속 기록 계산
  lib/storage.ts         기기 저장
  lib/feedback.ts        진동, 짤랑 소리
```
