
# JEONGEUN | My Portfolio

> HOSPITALITY × AI TECHNOLOGY  
> 숙박업과 AI 기술을 연결하는 사업가, 정은입니다.

## 1. 프로젝트 소개

코디세이 AI 올인원 과정의 웹 개발 학습 미션으로 제작한 개인 포트폴리오 웹사이트입니다.

숙박업 운영 경험과 AI·SW 학습 내용을 소개하고, GitHub에 등록한 프로젝트를 자동으로 불러오는 웹사이트를 구현했습니다.

외부 프레임워크 없이 순수 HTML, CSS, JavaScript를 사용하여 웹 개발의 기본 구조와 작동 원리를 학습했습니다.

## 2. 프로젝트 링크 및 주요 개념

- GitHub 저장소  
  https://github.com/jungeun1645-cpu/my-portfolio

- GitHub Pages 배포 주소  
  https://jungeun1645-cpu.github.io/my-portfolio/

### - HTML 및 CSS 핵심 개념

| 핵심 개념 | 한 문장 설명 | 프로젝트 적용 |
|---|---|---|
| HTML | 웹페이지의 구조를 만드는 언어 | 전체 페이지 구성 |
| CSS | 웹페이지의 디자인을 만드는 언어 | 색상, 글꼴, 레이아웃 |
| JavaScript | 웹페이지의 동작을 만드는 언어 | 사용자 인터랙션 |
| 시맨틱 태그 | HTML의 각 영역을 역할에 따라 구분하는 태그 | header, nav, main, section, footer |
| Flexbox | 요소를 가로나 세로 한 방향으로 정렬 | 네비게이션 메뉴 |
| Grid | 요소를 행과 열로 배치 | 프로젝트 카드 |
| Mobile First | 모바일 화면부터 설계하는 방식 | 반응형 디자인 |
| Media Query | 화면 크기에 따라 CSS를 변경하는 기능 | 768px, 1024px 분기점 |

### - JavaScript 핵심 개념

| 핵심 개념 | 한 문장 설명 | 프로젝트 적용 |
|---|---|---|
| DOM | HTML을 JavaScript로 조작할 수 있도록 객체로 표현한 구조 | 화면 요소 조작 |
| querySelector | 조건에 맞는 HTML 요소 하나를 선택 | 버튼, 메뉴 선택 |
| querySelectorAll | 조건에 맞는 HTML 요소를 모두 선택 | 여러 요소 선택 |
| addEventListener | 이벤트 발생 시 지정된 함수를 실행 | 버튼 클릭, 입력 감지 |
| classList.toggle | 클래스를 추가하거나 제거 | 햄버거 메뉴 |
| textContent | HTML 요소의 텍스트 변경 | 안내 메시지 표시 |
| innerHTML | HTML 요소 내부의 마크업 변경 | 프로젝트 카드 생성 |
| preventDefault | 브라우저의 기본 동작 방지 | 문의 폼 제출 |
| localStorage | 브라우저에 데이터를 지속적으로 저장 | 다크 모드 설정 유지 |
| IntersectionObserver | 요소가 화면과 교차하는지 감지 | 스크롤 애니메이션 |
| 화살표 함수 | 함수를 간결하게 작성하는 문법 | 이벤트 및 데이터 처리 |
| 구조분해 할당 | 객체에서 필요한 값을 쉽게 추출 | GitHub 저장소 정보 추출 |
| 템플릿 리터럴 | 문자열 안에 변수나 표현식을 삽입 | 동적 HTML 카드 생성 |
| map | 배열의 데이터를 새로운 형태로 변환 | 저장소를 HTML 카드로 변환 |
| filter | 조건에 맞는 배열 요소만 추출 | 언어별 프로젝트 필터링에 활용 가능 |
| forEach | 각 요소에 반복 작업 수행 | 요소 순회 및 이벤트 등록 |

### - API 및 비동기 처리

| 핵심 개념 | 한 문장 설명 | 프로젝트 적용 |
|---|---|---|
| API | 서로 다른 프로그램이 데이터를 주고받기 위한 약속 | GitHub 저장소 연동 |
| JSON | 데이터를 주고받기 위한 텍스트 형식 | GitHub 응답 데이터 |
| fetch | 외부 API에 데이터를 요청하는 기능 | 저장소 목록 요청 |
| async | 비동기 함수를 선언하는 문법 | API 요청 함수 |
| await | 비동기 작업의 결과를 기다리는 문법 | API 응답 대기 |
| try | 오류가 발생할 수 있는 작업을 실행 | API 호출 |
| catch | 작업 중 발생한 오류를 처리 | 오류 메시지 표시 |
| finally | 성공 또는 실패와 관계없이 실행 | 로딩 종료 및 화면 갱신 |

### - 상태 관리 및 렌더링

| 핵심 개념 | 한 문장 설명 |
|---|---|
| Event (이벤트) | 클릭이나 입력 등 프로그램에서 발생하는 사건 |
| State (상태) | 프로그램이 현재 가지고 있는 값이나 상황 |
| Rendering (렌더링) | 데이터를 화면에 반영하는 과정 |
| Loading | 데이터를 불러오는 중인 상태 |
| Success | 데이터를 정상적으로 가져온 상태 |
| Error | 데이터 요청에 실패한 상태 |
| Empty | 요청은 성공했지만 데이터가 없는 상태 |

### - 프로젝트의 상태 관리 흐름

| 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 테마 버튼 클릭 | currentTheme 변경 | 배경색 및 글자색 변경 |
| GitHub API | 데이터 요청 | projectState 변경 | 프로젝트 카드 또는 안내 메시지 표시 |
| 문의 폼 | 입력 및 제출 | formState 변경 | 오류 또는 성공 메시지 표시 |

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

---

## 16. 기술 선택 이유 및 설계 원칙

### 16-1. 이벤트 바인딩 방식의 선택 이유

본 프로젝트에서는 HTML의 인라인 이벤트 방식인 onclick 대신 JavaScript의 addEventListener()를 사용하여 이벤트를 등록했습니다.

#### 인라인 이벤트를 사용하지 않은 이유

- HTML은 웹페이지의 구조를 담당하고 JavaScript는 동작을 담당하도록 관심사를 분리할 수 있습니다.
- HTML 내부에 JavaScript 코드가 섞이지 않아 가독성이 향상됩니다.
- 동일한 요소에 여러 이벤트 리스너를 등록할 수 있습니다.
- removeEventListener()를 활용하여 필요한 경우 이벤트를 제거할 수 있습니다.
- 기능 수정 시 HTML 구조를 변경하지 않고 JavaScript 파일에서 관리할 수 있어 유지보수성이 향상됩니다.

본 프로젝트에서는 햄버거 메뉴, 다크 모드 버튼, 스크롤 이벤트, 문의 폼 제출 및 입력 이벤트에 addEventListener()를 적용했습니다.

#### 이벤트 위임(Event Delegation)

이벤트 위임은 자식 요소마다 이벤트 리스너를 등록하는 대신 부모 요소에 이벤트 리스너를 등록하고, 이벤트 버블링을 이용하여 실제 이벤트가 발생한 자식 요소를 식별하는 방식입니다.

동적으로 생성되는 요소가 많을 때 이벤트 리스너 수를 줄이고, 새롭게 추가된 요소에도 대응하기 쉽다는 장점이 있습니다.

현재 프로젝트에서는 주요 버튼과 입력 요소의 개수가 제한적이므로 직접 이벤트 바인딩 방식을 사용했습니다. 프로젝트 규모가 커지고 동적 요소가 증가한다면 이벤트 위임을 적용하여 유지보수성과 확장성을 개선할 수 있습니다.

### 16-2. 상태 관리(State Management)의 설계 이유

상태(State)는 현재 애플리케이션의 동작과 화면을 결정하는 데이터입니다.

본 프로젝트에서는 상태를 여러 DOM 요소에 분산하여 관리하지 않고, 관련 상태를 변수와 객체에 모아 관리하도록 설계했습니다.

#### 주요 상태 관리 구조

| 상태 | 관리 데이터 | 화면 반영 함수 |
|---|---|---|
| currentTheme | 현재 라이트 또는 다크 테마 | applyTheme() |
| projectState | 로딩 여부, 저장소 배열, 오류 메시지 | renderProjects() |
| formState | 제출 여부, 이름·이메일·문의 내용 오류 | renderFormErrors() |

#### 상태 중앙화의 장점

1. 단일 진실 공급원(Single Source of Truth)

관련 데이터를 하나의 상태 객체에서 관리하여 서로 다른 화면 요소가 불일치하는 문제를 줄일 수 있습니다.

2. 예측 가능성(Predictability)

동일한 상태를 렌더링 함수에 반영하면 일관된 화면 결과를 얻을 수 있습니다.

예를 들어 projectState.loading이 true이면 로딩 메시지를 표시하고, error가 존재하면 오류 메시지와 다시 시도 버튼을 표시합니다.

3. 데이터와 화면의 분리

API 요청과 입력값 검증은 데이터를 처리하고, 렌더링 함수는 처리된 상태를 DOM에 반영합니다.

이를 통해 데이터 처리 로직과 화면 표시 로직을 구분할 수 있습니다.

4. 디버깅 및 유지보수성 향상

오류가 발생했을 때 여러 HTML 요소를 각각 확인하는 대신 상태 객체와 렌더링 함수를 중심으로 원인을 추적할 수 있습니다.

#### 상태 변경 및 렌더링 흐름

사용자 이벤트 또는 API 응답
→ 상태(State) 변경
→ 렌더링(Render) 함수 실행
→ DOM 및 UI 업데이트

이러한 단방향 처리 흐름을 적용하여 프로그램의 동작을 이해하기 쉽고 예측 가능한 구조로 구성했습니다.

### 16-3. Mobile First 방식의 선택 이유

Mobile First는 모바일 화면을 기본으로 디자인한 후, 화면 크기가 증가할 때 미디어쿼리를 활용하여 태블릿과 데스크톱에 필요한 스타일을 확장하는 반응형 웹 개발 방식입니다.

본 프로젝트에서는 모바일 기본 스타일을 먼저 정의하고 min-width 기반 미디어쿼리를 적용했습니다.

#### Mobile First의 성능 및 유지보수 측면 장점

- 모바일 환경에 필요한 핵심 콘텐츠와 기능을 우선 설계할 수 있습니다.
- 복잡한 데스크톱 레이아웃을 모바일에서 다시 제거하거나 덮어쓰는 작업을 줄일 수 있습니다.
- 모바일 환경에서 불필요한 화면 구성과 복잡한 레이아웃 처리를 줄이는 데 유리합니다.
- 화면 크기에 따라 필요한 스타일을 단계적으로 확장할 수 있습니다.
- 중복 CSS와 불필요한 스타일 재정의를 줄여 코드 관리가 쉬워집니다.
- 모바일 기기의 제한된 화면 크기, 네트워크 환경 및 처리 성능을 우선적으로 고려할 수 있습니다.

본 프로젝트에서는 768px 및 1024px 기준의 반응형 미디어쿼리를 활용하여 화면 크기에 맞게 내비게이션, 콘텐츠 배치 및 프로젝트 카드 레이아웃을 확장했습니다.

모바일에서는 햄버거 메뉴와 세로 중심 레이아웃을 사용하고, 넓은 화면에서는 내비게이션과 콘텐츠를 가로 방향으로 확장합니다.

단, Mobile First 자체가 CSS 다운로드 용량이나 네트워크 요청 수를 자동으로 줄이는 것은 아닙니다. 실제 성능 개선을 위해서는 이미지 최적화, 불필요한 리소스 제거, CSS 경량화 등의 추가적인 최적화가 필요합니다.

이러한 이유로 본 프로젝트에서는 모바일 사용성과 성능을 고려한 확장 가능한 반응형 구조를 구현하기 위해 Mobile First 방식을 선택했습니다.

