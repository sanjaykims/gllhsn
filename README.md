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

방향: **성전의 오전** — 색은 주일 예배 성가대석에서 가져왔습니다. 대원들 뒤 성전 벽의 청자색, 영대의 버건디, 깨끗한 흰색.

- 색 (`src/app/globals.css`의 `:root`): 바탕 `--canvas #f7f9f8`, 청자 `--celadon #a9cbcf` / `--celadon-soft #e4eff0`, 영대 버건디 `--stole #6b2233`, 먹색 `--ink #17181c`, 밤 `--night #121316`(푸터). 넓은 면은 청자만 쓰고, 버건디는 페이지의 주요 버튼·숫자·현재 위치에만 씁니다.
- 글꼴: 모든 글은 Pretendard 한 가지(`src/app/fonts/pretendard/`에 자체 호스팅, OFL)로, 굵기는 400/500/600만 씁니다. 명조(Noto Serif KR)는 성경 말씀(`.scripture`)에만 씁니다.
- 글자 크기 단계: 13 라벨(`.t-label`) · 16 본문 · 20 리드(`.t-lead`) · 28 섹션(`.t-section`) · 페이지 제목(`.t-title`) · 홈 제목(`.t-display`). 새 크기를 만들지 말고 이 단계를 쓰세요.
- 시그니처: 홈 첫 화면의 어두운 띠 — 이름을 크게 쓰고, 그 아래 성가대 영상을 원래 비율(20:9) 그대로 잘라내지 않고 보여 줘서 대원 전체가 보이게 합니다. 영상 위에는 글자를 얹지 않습니다.
- 모션: 홈 첫 화면 글자의 한 번의 등장 애니메이션만. 영상은 무음 반복(`public/media/choir-loop.*`)이며 '움직임 줄이기'/데이터 절약 설정이면 정지 사진만 보여주고, 멈춤 버튼이 있습니다.
- 공유 미리보기 이미지: `src/app/opengraph-image.jpg` (성가대 사진).
