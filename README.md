# LOTTE Hotel &amp; Resort — Website Renewal Proposal

Figma 시안을 **1:1로 퍼블리싱**한 포트폴리오 페이지입니다.

- **1920px 기준** — 1920 모니터에서 1:1, 더 큰 모니터에서는 1920 구성이 중앙에 유지되고 좌우로 넘치는 화면(블리드)은 여백까지 자연스럽게 이어집니다. 1920보다 좁은 화면에서는 구성 그대로 비율 축소됩니다.
- **요소 단위 코딩** — 각 디바이스/브라우저 화면은 **그림자를 포함한 개별 PNG**로, Figma 좌표에 그대로 절대배치했습니다(통짜 슬라이스 없음). 타이틀·헤드라인·캡션은 **텍스트**로 코딩했습니다.
- **헤더 = 영상** — `assets/header.mp4` (1080p, 2.7MB, 자동재생·루프·무음, 화면에 보일 때만 재생)

## 모션 (Plus X 케이스스터디 방식)

[Plus X experience](https://www.plus-ex.com/experience) 상세 페이지와 같은 구성입니다.

| Plus X | 이 페이지 |
| --- | --- |
| WOW.js + animate.css `fadeInUp` (1s, offset 50) | `IntersectionObserver` + `fadeInUp` 키프레임 — 요소·텍스트 줄마다 한 번씩 opacity 0→1, 50px→0 |
| GSAP ScrollTrigger로 영상 재생/정지 | `IntersectionObserver`로 헤더 영상 재생/정지 |
| 부드러운 관성 스크롤 | [Lenis](https://github.com/darkroomengineering/lenis) (CDN, 없어도 페이지는 정상 동작) |

같은 줄에 있는 화면들은 0.12~0.15초 간격으로 순차 등장합니다. `prefers-reduced-motion` 사용자에게는 모션 없이 바로 보입니다.

## 로컬 실행

```bash
python -m http.server 8000
# http://localhost:8000
```

## GitHub Pages 배포

1. 이 폴더를 GitHub 저장소에 push
2. **Settings → Pages → Source**: `Deploy from a branch`, `main` / `/ (root)`
3. `https://<사용자명>.github.io/<저장소명>/` 에서 확인

## 구조

```
.
├── index.html      # 마크업 — 모든 요소가 Figma 좌표(--x, --y)로 배치
├── styles.css      # 1920 스테이지 · 타이포 · fadeInUp 모션
├── script.js       # 화면 맞춤 스케일 · 리빌 · 영상 재생 제어 · Lenis
└── assets/
    ├── header.mp4 / header-poster.png   # 헤더 영상 + 포스터
    ├── logo.png
    ├── s01-main-*.png      # 메인 화면 2종
    ├── s02-brand-*.png     # 브랜드 화면 3종
    ├── s03-rewards.png
    ├── s04-*.png           # 모바일 2 + room package
    ├── s05-*.png           # 브랜드 소개 + 모바일 3
    └── s06-detail-*.png    # 상세 페이지 2종
```

## 글꼴

- **Pretendard** — 타이틀·캡션 (Figma와 동일)
- 헤드라인 `warm emotion, beautiful moment` — Figma는 **Ogg TRIAL**(상용 폰트의 체험판, 웹 사용 불가)이라 가장 가까운 무료 웹폰트 **Cormorant Garamond**로 대체하고 줄 너비를 Figma에 맞췄습니다. Ogg 웹 라이선스를 구매하면 `styles.css`의 `.bt` `font-family`만 바꾸면 됩니다.

---

본 페이지는 포트폴리오 목적의 리뉴얼 제안 시안이며 실제 서비스와 무관합니다.
