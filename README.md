# moduai-cdn

공개 정적 자산 CDN입니다. GitHub Pages 사이트 루트는 `public/`이며, 앱별 런타임 자산은 `public/apps/<app>/`에 둡니다.

| 앱 | 자산 경로 |
|---|---|
| DeckCraft | `public/apps/deckcraft/` |
| GridCraft | `public/apps/gridcraft/` |
| PDFCraft | `public/apps/pdfcraft/` |
| WordCraft | `public/apps/wordcraft/` |
| HWP | `public/apps/hwp/` |

Pages 배포 artifact는 workflow에서 `public/`만 업로드합니다. 앱의 부모 화면과 iframe 문서는 서비스 저장소에 유지하고, 이 저장소에는 공개 가능한 정적 자산과 해당 라이선스 고지만 둡니다.
