# ExpandSource Lab (`expandsource.com`)

**엑소랩(ExpandSource Lab)** — IT · AI 실무 교육·훈련 및 1인 프로덕트 스튜디오 공식 웹사이트입니다.

## Tech Stack

- **Framework:** [Astro 5](https://astro.build/) (Static Output)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Deployment:** GitHub Pages (`expandsource.com` via `public/CNAME` & GitHub Actions)

## Local Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npm run check
npm run build
npm run preview
```

## Expanding Content

- **사이트 설정 / 교육 트랙 / 기술 매트릭스:** `src/config/site.ts`
- **프로덕트 / 실험(Lab) 추가:** `src/content/lab/_template.md`를 참고해 `src/content/lab/<slug>.md` 파일을 추가하면 메인 페이지와 `/lab/<slug>` 상세 페이지에 자동으로 반영됩니다.

## GitHub Pages 설정 참고

최초 배포 시 GitHub 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정하면 `main` 브랜치에 push할 때마다 자동 빌드·배포됩니다.
