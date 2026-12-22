
# JEONGEUN | My Portfolio

> HOSPITALITY × AI TECHNOLOGY  
> 숙박업과 AI 기술을 연결하는 사업가, 정은입니다.

## 1. 프로젝트 소개

코디세이 AI 올인원 과정의 웹 개발 학습 미션으로 제작한 개인 포트폴리오 웹사이트입니다.

숙박업 운영 경험과 AI·SW 학습 내용을 소개하고, GitHub에 등록한 프로젝트를 자동으로 불러오는 웹사이트를 구현했습니다.

외부 프레임워크 없이 순수 HTML, CSS, JavaScript를 사용하여 웹 개발의 기본 구조와 작동 원리를 학습했습니다.

## 2. 프로젝트 링크

- GitHub 저장소  
  https://github.com/jungeun1645-cpu/my-portfolio

- GitHub Pages 배포 주소  
  https://jungeun1645-cpu.github.io/my-portfolio/

## 3. 개발 환경 및 사용 기술

| 구분 | 사용 기술 |
|---|---|
| 운영체제 | Windows 11 |
| 개발 도구 | Visual Studio Code |
| HTML | HTML5, Semantic HTML |
| CSS | CSS3, Flexbox, Grid, Media Query |
| JavaScript | Vanilla JavaScript, ES6+ |
| API | GitHub REST API |
| 버전 관리 | Git, GitHub |
| 로컬 실행 | Live Server |
| 배포 | GitHub Pages |

## 4. 프로젝트 구조

```text
my-portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.png
└── docs/
    └── screenshots/
```

- index.html: 웹페이지 구조 및 콘텐츠
- style.css: 디자인, 반응형 레이아웃, 다크 모드
- main.js: 이벤트 처리, 상태 관리, API 연동
- images: 홈페이지 이미지
- docs/screenshots: 개발 및 실행 증빙자료

## 5. 주요 기능

### 5-1. 시맨틱 HTML

header, nav, main, section, article, footer 등의 시맨틱 태그를 활용하여 웹페이지의 구조와 각 영역의 의미를 구분했습니다.

### 5-2. 반응형 웹 디자인

- Mobile First 방식 적용
- Flexbox를 활용한 내비게이션 및 콘텐츠 배치
- CSS Grid를 활용한 프로젝트 카드 배치
- auto-fit과 minmax를 활용한 유동적인 카드 구성
- 768px 및 1024px 기준 반응형 디자인
- CSS 변수를 활용한 색상 및 디자인 관리
- Hover, Transition, Box Shadow 적용

### 5-3. JavaScript 사용자 인터랙션

- 모바일 햄버거 메뉴
- 부드러운 스크롤 이동
- 스크롤 위치에 따른 헤더 디자인 변경
- 맨 위로 이동하는 버튼
- IntersectionObserver를 활용한 등장 애니메이션

### 5-4. 다크 모드

CSS 변수와 data-theme 속성을 활용하여 라이트 모드와 다크 모드를 전환합니다.

localStorage를 활용하여 사용자가 선택한 테마를 저장하고, 새로고침 이후에도 유지하도록 구현했습니다.

### 5-5. 문의 폼 유효성 검사

- 이름 필수 입력 검사
- 이메일 필수 입력 및 형식 검사
- 문의 내용 필수 입력 검사
- 항목별 인라인 오류 메시지
- 입력값 실시간 재검증
- 정상 입력 시 성공 메시지 및 입력값 초기화
- event.preventDefault()를 활용한 기본 제출 동작 방지

현재 문의 폼은 입력값 검증 기능을 제공하며 실제 이메일은 전송하지 않습니다.

### 5-6. GitHub API 연동

GitHub REST API를 활용하여 공개 저장소 정보를 자동으로 가져옵니다.

사용 API:

```text
https://api.github.com/users/jungeun1645-cpu/repos
```

구현 내용:

- fetch를 활용한 API 요청
- async/await를 활용한 비동기 처리
- JSON 응답 데이터 변환
- 구조 분해 할당
- map과 템플릿 리터럴을 활용한 프로젝트 카드 생성
- 로딩 메시지
- 오류 메시지 및 다시 시도 버튼
- 빈 데이터 처리
- HTTP 403 및 429 요청 제한 처리
- HTML 특수문자 처리
- 프로젝트별 GitHub 링크 연결

## 6. 상태 관리 및 화면 렌더링

사용자 이벤트 또는 API 응답에 따라 상태를 변경하고, 변경된 상태를 화면에 반영하도록 구성했습니다.

### 다크 모드

```text
테마 버튼 클릭
→ currentTheme 변경
→ applyTheme()
→ 화면 테마 변경
→ localStorage 저장
```

### GitHub 프로젝트

```text
API 요청
→ projectState 변경
→ renderProjects()
→ 프로젝트 카드 또는 상태 메시지 표시
```

### 문의 폼

```text
폼 제출
→ 입력값 검증
→ formState 변경
→ renderFormErrors()
→ 오류 또는 성공 메시지 표시
```

## 7. 보너스 기능

| 기능 | 구현 여부 |
|---|---|
| 프로그래밍 언어별 프로젝트 필터 | 구현 |
| 메인 제목 타이핑 애니메이션 | 구현 |
| 시스템 다크 모드 자동 감지 | 구현 |
| 실제 이메일 전송 | 미구현 |

언어별 필터는 GitHub API 응답을 기반으로 버튼을 자동 생성하며, 선택한 언어에 해당하는 프로젝트만 표시합니다.

시스템 다크 모드는 prefers-color-scheme을 활용하며, 사용자가 직접 저장한 테마 설정을 우선 적용합니다.

타이핑 애니메이션은 prefers-reduced-motion 설정을 고려하여 구현했습니다.

## 8. 설치 및 실행 방법

### 로컬 실행

```bash
git clone https://github.com/jungeun1645-cpu/my-portfolio.git
cd my-portfolio
```

1. VS Code에서 프로젝트 폴더를 엽니다.
2. Live Server 확장 프로그램을 설치합니다.
3. index.html 파일을 엽니다.
4. Open with Live Server를 실행합니다.

별도의 패키지 설치나 API Key는 필요하지 않습니다.

### 배포 환경

GitHub Pages를 사용하여 main 브랜치의 루트 디렉터리를 배포합니다.

## 9. 테스트 결과

| 테스트 항목 | 결과 |
|---|---|
| 홈페이지 화면 표시 | 확인 |
| 모바일 반응형 화면 | 확인 |
| 다크 모드 화면 | 확인 |
| GitHub API 프로젝트 조회 | 확인 |
| 프로젝트 언어별 필터 | 확인 |
| 이름 필수 입력 검사 | 확인 |
| 이메일 형식 검사 | 확인 |
| 문의 내용 필수 입력 검사 | 확인 |
| API 연결 오류 및 재시도 | 로컬 실행 확인 |
| 빈 저장소 응답 처리 | 코드 구현, 별도 테스트 필요 |
| HTTP 403/429 요청 제한 | 코드 구현, 별도 테스트 필요 |

최종 실행 화면에서 GitHub 프로젝트 7개가 조회되었으며, Dockerfile 언어 필터가 적용되는 것을 확인했습니다.

## 10. 실행 화면 및 증빙자료

### 홈페이지 메인 화면

![홈페이지 메인](screenshots/28-final-homepage-preview.png)

### 모바일 반응형 화면

![모바일 화면](screenshots/29-final-mobile.png)

### 다크 모드

![다크 모드](screenshots/30-final-dark-mode.png)

### GitHub API 및 언어 필터

![GitHub 프로젝트](screenshots/31-final-github-projects-language-filter.png)

### 문의 폼 유효성 검사

![문의 폼 검증](screenshots/32-final-contact-validation.png)

### GitHub Pages 배포 설정

![GitHub Pages](screenshots/27-github-pages-settings.png)

### GitHub 업로드

![GitHub Push](screenshots/33-github-push-success.png)

## 11. Git 개발 이력

| 커밋 ID | 작업 내용 |
|---|---|
| dd73835 | 프로젝트 초기 설정 |
| c659196 | 시맨틱 HTML 구조 작성 |
| c5f72d5 | 반응형 CSS 및 다크 모드 디자인 |
| e7c8235 | JavaScript 인터랙션 및 테마 저장 |
| c530305 | 문의 폼 유효성 검사 및 이름 수정 |
| 26589b3 | GitHub API 및 동적 프로젝트 카드 |
| 663d061 | 언어 필터, 타이핑 효과, 시스템 테마 |

## 12. 오류 해결 과정

### JavaScript DOM 요소 연결 오류

문의 폼에서 사용하는 DOM 요소의 선언이 누락되어 오류가 발생했습니다.

querySelector를 활용한 요소 선택 코드를 확인하고, 변수 선언 및 이벤트 처리 순서를 정리하여 해결했습니다.

### GitHub 원격 저장소 미연결

git remote -v 명령어 실행 시 원격 저장소가 표시되지 않았습니다.

GitHub 저장소를 생성한 후 git remote add origin 명령어를 사용하여 연결했습니다.

### GitHub Pages 배포 설정 문제

원격 저장소에 main 브랜치가 반영되지 않아 배포 브랜치를 선택할 수 없었습니다.

git push -u origin main 명령어로 코드를 업로드한 후 GitHub Pages 배포 설정을 진행했습니다.

## 13. 학습한 내용

이번 프로젝트를 통해 HTML은 웹페이지의 구조, CSS는 디자인과 배치, JavaScript는 사용자 인터랙션과 데이터 처리를 담당한다는 것을 학습했습니다.

특히 GitHub API를 활용하면서 외부 서버의 데이터를 요청하고, JSON 응답을 JavaScript로 처리하여 실제 화면에 반영하는 과정을 경험했습니다.

또한 Git을 활용하여 기능별 변경 이력을 관리하고 GitHub Pages를 통해 웹사이트를 배포하는 전체 개발 과정을 학습했습니다.

## 14. 향후 발전 방향

- 숙박업 예약 관리 자동화
- 객실 예약률 및 매출 데이터 분석
- AI 기반 고객 응대 시스템
- 자체 숙소 예약 홈페이지 개발
- API 기반 숙박업 통합 운영 플랫폼 구축

## 15. 개발자

- 이름: 정은
- 교육 과정: 코디세이 AI 올인원
- 관심 분야: AI, 웹 개발, 숙박업 운영 자동화
- GitHub: https://github.com/jungeun1645-cpu
