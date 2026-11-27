# LOTTE Hotel &amp; Resort — Website Renewal Proposal

Figma 시안을 **1:1로 퍼블리싱**한 포트폴리오 페이지입니다. 원본 디자인(1920px)을 그대로 코드로 옮기고, 모션을 더했습니다.

- **기본 1920px 고정** — 더 큰 모니터에서는 1920 레이아웃이 중앙에 유지되고, 좁은 화면에서는 레이아웃 비율 그대로 축소됩니다.
- **헤더 = 영상(video)** — Figma 헤더 비주얼이 영상 파일이라 `<video>`로 구현했습니다.
- **모션** — 헤더 영상 자동재생, 섹션별 스크롤 리빌(fade + slide-up).

## 🎬 헤더 영상 넣기 (중요)

헤더 영상은 Figma에서 추출할 수 없어, 영상 파일을 직접 넣어야 합니다.

1. 헤더 영상 파일을 `assets/header.mp4` 로 저장하세요. (권장: 1920×1080, H.264 mp4, 무음)
2. 끝입니다. 영상이 없으면 `assets/header-poster.png`(원본 헤더 이미지)가 대신 표시됩니다.

> 세로 비율이 다른 영상도 `object-fit: cover`로 채워집니다. WebM도 쓰려면 `index.html`의 `<video>` 안에 `<source src="assets/header.webm" type="video/webm">`를 추가하세요.

## 로컬 실행

정적 파일이라 서버만 있으면 됩니다.

```bash
# 예시
python -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## GitHub Pages 배포

1. 이 폴더를 GitHub 저장소에 push 합니다.
2. 저장소 **Settings → Pages → Source**를 `Deploy from a branch`, 브랜치 `main` / 폴더 `/ (root)`로 지정합니다.
3. 몇 분 뒤 `https://<사용자명>.github.io/<저장소명>/` 에서 확인할 수 있습니다.

`.nojekyll` 파일이 포함되어 있어 GitHub Pages가 파일을 그대로 서빙합니다.

## 구조

```
.
├── index.html          # 마크업 (헤더 영상 + 섹션 밴드)
├── styles.css          # 1920 고정 스테이지 · 헤더 오버레이 · 모션
├── script.js           # 화면 맞춤 스케일 · 스크롤 리빌 · 영상 재생
└── assets/
    ├── header.mp4      # (직접 추가) 헤더 영상
    ├── header-poster.png
    ├── logo.png
    └── b1.png … b7.png # 디자인 섹션 슬라이스
```

## 글꼴

- **Pretendard** — 타이틀·본문 (CDN)
- 디스플레이 영문 타이포그래피는 원본 시안 이미지에 포함되어 있습니다.

---

본 페이지는 포트폴리오 목적의 리뉴얼 제안 시안이며 실제 서비스와 무관합니다.
