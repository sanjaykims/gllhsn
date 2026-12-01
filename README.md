# 호산나찬양대 (갈릴리교회)

갈릴리교회 호산나찬양대 홈페이지입니다. Next.js(App Router) + TypeScript + Tailwind CSS로 제작되었습니다.

## 개발 서버 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 콘텐츠 수정하기

대부분의 콘텐츠는 코드를 몰라도 아래 파일들만 수정하면 사이트에 반영됩니다.

| 내용 | 파일 |
| --- | --- |
| 사이트 이름/태그라인/연습 요일·시간·장소 | `src/data/site.ts` |
| 지휘자·반주자·성가대장, 파트 인원 | `src/data/members.ts` |
| 공지사항 | `src/data/notices.ts` |
| 찬양 영상 (유튜브) | `src/data/videos.ts` |
| 사진 갤러리 | `src/data/gallery.ts` (이미지는 `public/gallery/`에 추가) |
| 주간 찬양 음원 | `src/data/audio.ts` (mp3는 `public/audio/`에 추가) |
| 악보 · 파트연습 자료 | 사이트의 `/scores` 페이지에서 '자료 올리기' (비밀번호 필요, Supabase 저장) |

각 파일 상단에 작성 예시와 안내 주석이 있습니다.

매주 새 찬양 음원을 올리는 절차와 배포 관련 트러블슈팅은
[`docs/weekly-audio-upload.md`](docs/weekly-audio-upload.md)를 참고하세요.

## 배포 (Vercel)

1. [vercel.com](https://vercel.com)에 GitHub 계정으로 로그인
2. "Add New Project" → 이 저장소(gllhsn) 선택 → Deploy
3. 이후 `main` 브랜치에 푸시할 때마다 자동으로 재배포됩니다.

## 디자인

방향: **찬송가 × 성가대 가운** — 인쇄된 찬송가/주보처럼, 색은 대원들이 실제로 입는 가운에서 가져왔습니다.

- 색 (`src/app/globals.css`의 `:root`): 아이보리 종이 `--paper #f6f1e9`, 찬송가 먹색 `--ink #1f1a1b`, 영대 버건디 `--wine #6e2434`. 비율은 종이 60 · 먹 30 · 버건디 10 — 버건디는 숫자, 링크, 페이지당 한 개의 주요 버튼, 홈의 시편 띠에만 씁니다.
- 글꼴: 제목은 Noto Serif KR(명조, `@fontsource-variable/noto-serif-kr`), 본문은 Pretendard(`src/app/fonts/pretendard/`에 자체 호스팅, OFL).
- 시그니처: 섹션 머리의 이중 괘선(`.rule-double`), 목차식 점선 리더(`.leader`), 버건디 명조 숫자(`.numeral`).
- 모션: 홈 상단 제목/영상의 한 번의 등장 애니메이션만. 홈 영상은 무음 반복(`public/media/choir-loop.*`)이며 '움직임 줄이기'/데이터 절약 설정이면 정지 사진만 보여주고, 멈춤 버튼이 있습니다.
- 공유 미리보기 이미지: `src/app/opengraph-image.jpg` (성가대 사진).
