# NemoDrop

NemoDrop은 로그인 없이 파일이나 텍스트를 빠르게 공유하는 임시 공유 서비스입니다. 업로드하면 6자리 공유 코드, 공유 링크, QR 코드가 생성되고, 받는 사람은 코드나 링크로 접속해 파일을 내려받거나 공유된 텍스트를 복사할 수 있습니다.

## 화면 캡처

### 홈 화면

![NemoDrop 홈 화면](./docs/images/nemodrop-home.png)

### 파일 업로드 화면

![NemoDrop 파일 업로드 화면](./docs/images/nemodrop-upload.png)

### 공유 코드/QR 화면

![NemoDrop 공유 코드와 QR 화면](./docs/images/nemodrop-share-qr.png)

### 파일 다운로드 화면

![NemoDrop 파일 다운로드 화면](./docs/images/nemodrop-file-download.png)

### 텍스트 다운로드 화면

![NemoDrop 텍스트 다운로드 화면](./docs/images/nemodrop-download.png)

## 주요 기능

- 파일 업로드: 여러 파일을 합쳐 최대 5GB까지 업로드, 여러 파일은 ZIP 하나로 받기
- 텍스트 공유: 짧은 메모부터 큰 텍스트까지 임시 공유
- 코드 기반 수신: 6자리 공유 코드로 다운로드 페이지 접근(홈의 「가져오기」 탭에서 입력)
- 공유 링크와 QR 코드: 모바일과 데스크톱 간 전달을 쉽게 처리
- 만료 시간 설정: 업로드할 때 30분~3시간(30분 단위, 기본 1시간) 중에서 고르고, 만료된 세션과 파일은 매시간 도는 정리 작업이 삭제
- 업로드 이력: 현재 브라우저에서 최근 공유 항목 확인
- 다국어 UI: 한국어와 영어 지원
- 운영 로그: 프로덕션 환경에서 Discord Webhook으로 업로드/다운로드 로그 전송 가능

## 디자인 시스템

서비스 이름의 "네모"를 시각 언어로 삼아, 숫자 하나당 네모 한 칸·뷰파인더 모서리로 화면을 구성했습니다.
화면 위쪽은 브랜드 색 띠로 덮고, 홈 기능 소개는 네모 조각으로 그린 그림을 씁니다.
모눈 선이나 발광 효과처럼 흔한 템플릿 인상을 주는 장식은 쓰지 않고, 글꼴은 IBM Plex Sans KR·IBM Plex Mono 를 씁니다.
색·글자·반경·그림자·움직임은 모두 `reference → system → component` 3계층 CSS 변수 토큰으로 정의하고 Tailwind CSS 4 `@theme` 에 연결했습니다.
Tailwind 에 드러나는 이름은 shadcn/ui 와 같아서(`bg-primary`, `text-muted-foreground`, `rounded-md`, `text-sm`) shadcn 컴포넌트를 그대로 들여와도 이 토큰으로 그려집니다.
Tailwind 기본 팔레트를 비워서 토큰 밖의 클래스는 만들어지지 않고, 라이트·다크 테마는 system 계층에서만 갈라집니다.
비워 두는 것만으로 못 막는 임의 값(`bg-[#…]`, `text-[13px]`)과 원시 토큰 직접 참조는 ESLint 규칙이 막습니다.
이 규칙은 코딩 도구(Claude Code, Codex, Antigravity CLI)의 수정 직후 훅, 커밋 직전, `npm run lint`, 배포 CI 네 곳에서 돕니다.

- 토큰 파일: [`styles/tokens/`](./styles/tokens)
- 강제 규칙: [`eslint-rules/design-tokens.mjs`](./eslint-rules/design-tokens.mjs), 기본 요소 대신 공통 컴포넌트를 쓰게 하는 [`eslint-rules/ui.mjs`](./eslint-rules/ui.mjs)
- 코딩 에이전트 규칙: [`AGENTS.md`](./AGENTS.md) — [agent-kit](https://github.com/nemokoala/agent-kit) 프론트엔드 프리셋과 [`.agent-kit/rules/`](./.agent-kit/rules)의 프로젝트 규칙을 합친 것. `npm run kit:update`로 공통본을 받고 `npm run kit:check`로 확인한다
- 설계와 규칙: [`docs/design-tokens.md`](./docs/design-tokens.md)

## 기술 스택

- Framework: Next.js 16 App Router
- Language: TypeScript, React 19
- Styling: Tailwind CSS 4 + 3계층 디자인 토큰(ref → sys → comp, shadcn 이름 호환), Radix UI 기반 UI 컴포넌트, lucide-react 아이콘, next-themes 라이트·다크 테마
- Data fetching: TanStack Query
- Database: SQLite, Prisma 7, better-sqlite3 adapter
- File handling: Busboy multipart streaming, 로컬 파일시스템 저장
- Download packaging: archiver ZIP 생성
- i18n: next-intl
- Scheduler: node-cron으로 만료 세션 정리
- Analytics/Log: Google Analytics, Discord Webhook 선택 연동

## 로컬 실행

```bash
npm install
npm run dev
```

개발 서버는 `http://localhost:3001`에서 실행됩니다.

`npm install` 하면 git pre-commit 훅(husky)이 함께 설치됩니다. 커밋할 때 스테이징한 파일만 골라
ESLint(`--fix`)와 Prettier 를 돌리고, 고칠 수 없는 린트 오류가 있으면 커밋을 막습니다.
전체 파일 포맷은 `npm run format`, 확인만 할 때는 `npm run format:check` 를 씁니다.

프로덕션 빌드는 아래 명령으로 확인합니다.

```bash
npm run build
npm run start
```

## 환경 변수

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_BASE_URL="https://your-domain.example"
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE="5368709120"
MAX_FILE_SIZE_LABEL="5GB"
MAX_TEXT_BYTES="52428800"
MAX_TEXT_BYTES_LABEL="50 MB"
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/..."
```

- `DATABASE_URL`: SQLite 데이터베이스 경로
- `NEXT_PUBLIC_BASE_URL`: 공유 링크와 QR 코드에 사용할 외부 접속 URL
- `UPLOAD_DIR`: 업로드 파일 저장 경로
- `MAX_FILE_SIZE`: 파일 업로드 총량 제한
- `MAX_TEXT_BYTES`: 텍스트 공유 크기 제한
- `NEXT_PUBLIC_GA_ID`: Google Analytics Measurement ID
- `DISCORD_WEBHOOK_URL`: 프로덕션 로그 전송용 Discord Webhook URL

## 배포 방식

현재 배포는 Windows 미니 PC 위의 WSL 환경에서 Next.js 프로덕션 서버를 실행하고, Windows/WSL 앞단의 Nginx가 외부 요청을 받아 Next.js 서버로 프록시하는 방식입니다.

배포 흐름은 다음과 같습니다.

```bash
npm ci
npx prisma migrate deploy
npm run build
npm run start
```

Next.js 앱은 기본적으로 WSL 내부 `3001` 포트에서 실행합니다. Nginx는 외부 도메인의 HTTP/HTTPS 요청을 받아 `http://127.0.0.1:3001`로 전달합니다.

Nginx 예시 설정입니다.

```nginx
server {
    server_name your-domain.example;

    client_max_body_size 6g;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

운영 시에는 SQLite DB 파일과 `UPLOAD_DIR` 경로가 유지되도록 WSL 내부의 영구 디렉터리에 두고, 앱 프로세스는 `systemd`, `pm2`, 작업 스케줄러 등으로 재시작되도록 관리합니다.
