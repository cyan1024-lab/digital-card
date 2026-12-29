# 김지현 디지털 명함

## 배포
1. GitHub에 cyan1024-lab 계정으로 로그인합니다.
2. 신규 공개 저장소 digital-card를 만듭니다. 기존 저장소가 있으면 변경하지 말고 확인하세요.
3. 이 ZIP을 풀고 내부 파일(index.html, style.css, script.js, contact.vcf, README.md, assets 폴더)을 저장소 루트에 올립니다.
4. Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
5. 배포가 성공하면 https://cyan1024-lab.github.io/digital-card/ 에서 접속을 확인합니다.
6. assets/qr.png가 그 주소를 가리킵니다. 실제 배포 전에는 QR 대상 주소가 아직 작동하지 않을 수 있습니다.

## 수정
- 이름, 직위, 이메일 등의 화면 표시: index.html
- 연락처 파일: contact.vcf (UTF-8, CRLF, vCard 3.0)
- 공유 주소: script.js CARD_URL, index.html canonical 및 og:url, og:image, assets/qr.png
- 공유 이미지: assets/share.png (1200×630), 프로필 사진 대신 개인 이니셜을 사용
- 색상, 간격 등: style.css
- 주소 출처: https://www.ikw.ac.kr/page/2506/1629.tc
- 전화·문자·개인 SNS는 공개 범위에 포함되지 않아 제공하지 않습니다.
- 추적이나 분석 도구, 외부 실행 라이브러리, 방문자 정보 입력 양식이 없습니다.
- 실제 연락처 가져오기와 공유 동작은 사용 기기/앱에 따라 달라질 수 있습니다.
