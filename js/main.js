
// ===========================================
// SERI | My Portfolio
// JavaScript
// ===========================================


// ===========================================
// 1. DOM 요소 선택
// ===========================================

const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const themeButton = document.querySelector("#theme-toggle");
const scrollTopButton = document.querySelector("#scroll-top");
const rootElement = document.documentElement;

console.log("JavaScript 연결 성공!");


// ===========================================
// 2. 햄버거 메뉴 구현
// ===========================================

// 메뉴 열림 및 닫힘 상태를 화면에 반영
const updateMenuButton = () => {

    const isMenuOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isMenuOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isMenuOpen);

    menuToggle.setAttribute(
        "aria-label",
        isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

};

// 햄버거 버튼 클릭 이벤트
menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    updateMenuButton();

    console.log(
        "메뉴 상태:",
        navMenu.classList.contains("active")
    );

});


// ===========================================
// 3. 부드러운 스크롤 구현
// ===========================================

const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetSection = document.getElementById(
            targetId.slice(1)
        );

        if (!targetSection) {
            return;
        }

        // 브라우저 기본 이동 방지
        event.preventDefault();

        // 모바일 메뉴 닫기
        navMenu.classList.remove("active");

        updateMenuButton();

        // 해당 영역으로 부드럽게 이동
        targetSection.scrollIntoView({
            behavior: "smooth"
        });

        console.log("이동한 영역:", targetId);

    });

});


// ===========================================
// 4. 스크롤 위치에 따른 화면 변경
// ===========================================

const updateScrollState = () => {

    const scrollPosition = window.scrollY;

    // 60px 이상이면 상단 메뉴 디자인 변경
    if (scrollPosition >= 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

    // 300px 이상이면 상단 이동 버튼 표시
    if (scrollPosition >= 300) {

        scrollTopButton.classList.add("show");

    } else {

        scrollTopButton.classList.remove("show");

    }

};

// 스크롤 이벤트 감지
window.addEventListener("scroll", updateScrollState);

// 초기 스크롤 상태 적용
updateScrollState();


// ===========================================
// 5. 맨 위로 이동하는 버튼
// ===========================================

scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===========================================
// 6. 다크 모드 및 localStorage
// ===========================================

// 기본 테마 설정
let currentTheme = "light";

// 브라우저에 저장된 테마 불러오기
try {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {

        currentTheme = savedTheme;

    }

} catch (error) {

    console.warn("테마 설정을 불러올 수 없습니다.", error);

}

// 현재 테마를 화면에 반영하는 함수
const applyTheme = () => {

    // HTML 테마 속성 변경
    rootElement.setAttribute("data-theme", currentTheme);

    // 버튼 아이콘 변경
    themeButton.textContent =
        currentTheme === "dark" ? "☀️" : "🌙";

    // 접근성 상태 변경
    themeButton.setAttribute(
        "aria-pressed",
        currentTheme === "dark"
    );

    themeButton.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? "라이트 모드 전환"
            : "다크 모드 전환"
    );

};

// 다크 모드 버튼 클릭 이벤트
themeButton.addEventListener("click", () => {

    // 현재 테마 변경
    currentTheme =
        currentTheme === "light" ? "dark" : "light";

    // 변경된 테마 화면에 적용
    applyTheme();

    // 선택한 테마를 브라우저에 저장
    try {

        localStorage.setItem("theme", currentTheme);

    } catch (error) {

        console.warn("테마 설정을 저장할 수 없습니다.", error);

    }

    console.log("현재 테마:", currentTheme);

});

// 홈페이지 실행 시 초기 테마 적용
applyTheme();

console.log("초기 테마:", currentTheme);


// ===========================================
// 다음 단계: IntersectionObserver
// ===========================================

// ===========================================
// 7. IntersectionObserver 스크롤 애니메이션
// ===========================================

// 애니메이션을 적용할 영역 선택
const revealSections = document.querySelectorAll(".reveal");

// 브라우저의 기능 지원 여부 확인
if ("IntersectionObserver" in window) {

    // 관찰자 생성
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                // 영역이 화면에 들어온 경우
                if (entry.isIntersecting) {

                    // 콘텐츠 표시
                    entry.target.classList.add("visible");

                    // 애니메이션이 반복되지 않도록 관찰 종료
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.2
        }
    );

    // 각 영역에 관찰 기능 적용
    revealSections.forEach((section) => {

        section.classList.add("reveal-ready");

        revealObserver.observe(section);

    });

}
