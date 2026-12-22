
// ===========================================
// JEONGEUN | My Portfolio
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

const updateMenuButton = () => {

    const isMenuOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isMenuOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isMenuOpen);

    menuToggle.setAttribute(
        "aria-label",
        isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

};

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

        event.preventDefault();

        navMenu.classList.remove("active");

        updateMenuButton();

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

    if (scrollPosition >= 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

    if (scrollPosition >= 300) {

        scrollTopButton.classList.add("show");

    } else {

        scrollTopButton.classList.remove("show");

    }

};

window.addEventListener("scroll", updateScrollState);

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

let currentTheme = "light";

try {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {

        currentTheme = savedTheme;

    }

} catch (error) {

    console.warn("테마 설정을 불러올 수 없습니다.", error);

}

const applyTheme = () => {

    rootElement.setAttribute("data-theme", currentTheme);

    themeButton.textContent =
        currentTheme === "dark" ? "☀️" : "🌙";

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

themeButton.addEventListener("click", () => {

    currentTheme =
        currentTheme === "light" ? "dark" : "light";

    applyTheme();

    try {

        localStorage.setItem("theme", currentTheme);

    } catch (error) {

        console.warn("테마 설정을 저장할 수 없습니다.", error);

    }

    console.log("현재 테마:", currentTheme);

});

applyTheme();

console.log("초기 테마:", currentTheme);


// ===========================================
// 7. IntersectionObserver 스크롤 애니메이션
// ===========================================

const revealSections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.2
        }
    );

    revealSections.forEach((section) => {

        section.classList.add("reveal-ready");

        revealObserver.observe(section);

    });

}


// ===========================================
// 8. 문의 폼 요소 선택
// ===========================================

const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formStatus = document.querySelector("#form-status");

console.log("문의 폼 연결 확인:", contactForm);


// ===========================================
// 9. 이메일 형식 검증 함수
// ===========================================

const validateEmail = (email) => {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);

};


// ===========================================
// 10. 문의 폼 상태 관리
// ===========================================

const formState = {

    submitted: false,

    errors: {

        name: "",
        email: "",
        message: ""

    }

};


// ===========================================
// 11. 입력값 검증 함수
// ===========================================

// 이름 검증
const validateNameField = () => {

    const name = nameInput.value.trim();

    if (name === "") {

        return "이름을 입력해 주세요.";

    }

    return "";

};


// 이메일 검증
const validateEmailField = () => {

    const email = emailInput.value.trim();

    if (email === "") {

        return "이메일을 입력해 주세요.";

    }

    if (!validateEmail(email)) {

        return "올바른 이메일 형식을 입력해 주세요.";

    }

    return "";

};


// 문의 내용 검증
const validateMessageField = () => {

    const message = messageInput.value.trim();

    if (message === "") {

        return "문의 내용을 입력해 주세요.";

    }

    return "";

};


// ===========================================
// 12. 오류 메시지 화면 반영
// ===========================================

const renderFieldError = (input, errorElement, errorMessage) => {

    errorElement.textContent = errorMessage;

    if (errorMessage !== "") {

        input.classList.add("input-error");

        input.setAttribute("aria-invalid", "true");

    } else {

        input.classList.remove("input-error");

        input.setAttribute("aria-invalid", "false");

    }

};


const renderFormErrors = () => {

    renderFieldError(
        nameInput,
        nameError,
        formState.errors.name
    );

    renderFieldError(
        emailInput,
        emailError,
        formState.errors.email
    );

    renderFieldError(
        messageInput,
        messageError,
        formState.errors.message
    );

};


// ===========================================
// 13. 문의 폼 초기화 함수
// ===========================================

const resetContactForm = () => {

    // HTML 입력값 초기화
    contactForm.reset();

    // 제출 상태 초기화
    formState.submitted = false;

    // 오류 상태 초기화
    formState.errors.name = "";
    formState.errors.email = "";
    formState.errors.message = "";

    // 초기화된 오류 상태를 화면에 반영
    renderFormErrors();

};


// ===========================================
// 14. 문의 폼 제출 이벤트
// ===========================================

contactForm.addEventListener("submit", (event) => {

    // 브라우저 기본 제출 동작 방지
    event.preventDefault();

    // 제출 상태 변경
    formState.submitted = true;

    // 기존 성공 메시지 초기화
    formStatus.textContent = "";

    // 각 입력값 검증
    formState.errors.name = validateNameField();

    formState.errors.email = validateEmailField();

    formState.errors.message = validateMessageField();

    // 오류 상태를 화면에 반영
    renderFormErrors();

    // 모든 입력값이 정상인지 확인
    const isValid =
        formState.errors.name === "" &&
        formState.errors.email === "" &&
        formState.errors.message === "";

    // 오류가 있으면 실행 종료
    if (!isValid) {

        console.log("문의 폼 입력값 검증 실패");

        return;

    }

    // 정상 입력 시 문의 폼 초기화
    resetContactForm();

    // 성공 메시지 표시
    formStatus.textContent =
        "입력값 검증에 성공했습니다! (실제 이메일은 전송되지 않습니다.)";

    console.log("문의 폼 입력값 검증 성공");

    console.log("문의 폼 초기화 완료");

});


// ===========================================
// 15. 실시간 입력값 검증
// ===========================================

// 이름 입력값 변경 감지
nameInput.addEventListener("input", () => {

    formStatus.textContent = "";

    if (!formState.submitted) {
        return;
    }

    formState.errors.name = validateNameField();

    renderFormErrors();

});


// 이메일 입력값 변경 감지
emailInput.addEventListener("input", () => {

    formStatus.textContent = "";

    if (!formState.submitted) {
        return;
    }

    formState.errors.email = validateEmailField();

    renderFormErrors();

});


// 문의 내용 입력값 변경 감지
messageInput.addEventListener("input", () => {

    formStatus.textContent = "";

    if (!formState.submitted) {
        return;
    }

    formState.errors.message = validateMessageField();

    renderFormErrors();

});

// ===========================================
// 16. GitHub API 요소 선택
// ===========================================

const githubUsername = "jungeun1645-cpu";

const projectList = document.querySelector("#project-list");
const projectStatus = document.querySelector("#project-status");
const retryButton = document.querySelector("#retry-btn");


// ===========================================
// 17. 프로젝트 상태 관리
// ===========================================

const projectState = {
    loading: false,
    repositories: [],
    error: ""
};


// ===========================================
// 18. HTML 특수문자 처리
// ===========================================

const escapeHtml = (value) => {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

};


// ===========================================
// 19. 프로젝트 화면 반영
// ===========================================

const renderProjects = () => {

    projectList.innerHTML = "";
    projectStatus.textContent = "";
    retryButton.hidden = true;

    // 로딩 상태
    if (projectState.loading) {

        projectStatus.textContent =
            "프로젝트를 불러오는 중입니다...";

        return;

    }

    // 오류 상태
    if (projectState.error) {

        projectStatus.textContent = projectState.error;

        retryButton.hidden = false;

        return;

    }

    // 빈 데이터 처리
    if (projectState.repositories.length === 0) {

        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";

        return;

    }

    // GitHub 데이터를 HTML 카드로 변환
    const projectCards = projectState.repositories.map((repo) => {

        // 구조 분해 할당
        const {
            name,
            description,
            language,
            html_url,
            stargazers_count
        } = repo;

        const safeUrl =
            typeof html_url === "string" &&
            html_url.startsWith("https://github.com/")
                ? html_url
                : "https://github.com/";

        return `
            <article class="project-card">

                <h3>${escapeHtml(name)}</h3>

                <p>
                    ${escapeHtml(description || "프로젝트 설명이 없습니다.")}
                </p>

                <div class="project-meta">

                    <span>
                        ${escapeHtml(language || "기타")}
                    </span>

                    <span>
                        ⭐ ${escapeHtml(stargazers_count || 0)}
                    </span>

                </div>

                <a href="${escapeHtml(safeUrl)}"
                   target="_blank"
                   rel="noopener noreferrer">

                    View on GitHub ↗

                </a>

            </article>
        `;

    });

    projectList.innerHTML = projectCards.join("");

    projectStatus.textContent =
        `총 ${projectState.repositories.length}개의 프로젝트`;

};


// ===========================================
// 20. GitHub API 데이터 요청
// ===========================================

const fetchProjects = async () => {

    // 중복 요청 방지
    if (projectState.loading) {
        return;
    }

    projectState.loading = true;
    projectState.error = "";
    projectState.repositories = [];

    renderProjects();

    try {

        const apiUrl =
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`;

        const response = await fetch(apiUrl);

        // API 요청 제한 처리
        if (response.status === 403 ||
            response.status === 429) {

            throw new Error(
                "GitHub API 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요."
            );

        }

        // 기타 HTTP 오류 처리
        if (!response.ok) {

            throw new Error(
                `GitHub API 오류 (${response.status})`
            );

        }

        // JSON 데이터를 JavaScript 배열로 변환
        const repositories = await response.json();

        if (!Array.isArray(repositories)) {

            throw new Error("잘못된 데이터 형식입니다.");

        }

        projectState.repositories = repositories;

        console.log(
            "GitHub 프로젝트 불러오기 성공:",
            repositories.length
        );

    } catch (error) {

        projectState.error =
            `프로젝트를 불러올 수 없습니다. ${error.message}`;

        console.error("GitHub API 오류:", error);

    } finally {

        projectState.loading = false;

        renderProjects();

    }

};


// ===========================================
// 21. 다시 시도 버튼
// ===========================================

retryButton.addEventListener("click", () => {

    fetchProjects();

});


// ===========================================
// 22. 홈페이지 시작 시 프로젝트 불러오기
// ===========================================

fetchProjects();

// ===========================================
// 23. BONUS - 프로젝트 언어 필터
// ===========================================

const languageFilter = document.createElement("div");

languageFilter.className = "language-filter";

projectList.before(languageFilter);


// 선택한 언어의 프로젝트만 표시
const filterProjects = (language) => {

    const cards = projectList.querySelectorAll(".project-card");

    cards.forEach((card) => {

        const cardLanguage =
            card.querySelector(".project-meta span")?.textContent.trim();

        card.hidden =
            language !== "All" &&
            cardLanguage !== language;

    });

    languageFilter.querySelectorAll("button").forEach((button) => {

        const isActive = button.dataset.language === language;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });

};


// 언어별 필터 버튼 생성
const renderLanguageFilter = () => {

    languageFilter.innerHTML = "";

    if (
        projectState.loading ||
        projectState.error ||
        projectState.repositories.length === 0
    ) {
        return;
    }

    const languages = [
        "All",
        ...new Set(
            projectState.repositories.map(
                (repo) => repo.language || "기타"
            )
        )
    ];

    languages.forEach((language) => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = language;
        button.dataset.language = language;

        button.addEventListener("click", () => {

            filterProjects(language);

        });

        languageFilter.appendChild(button);

    });

    filterProjects("All");

};


// 프로젝트 목록 변경 감지
const projectObserver = new MutationObserver(() => {

    renderLanguageFilter();

});

projectObserver.observe(projectList, {
    childList: true
});

renderLanguageFilter();


// ===========================================
// 24. BONUS - 타이핑 효과
// ===========================================

const heroTitle = document.querySelector("#hero h1");

const originalTitle = heroTitle.textContent;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (!reducedMotion.matches) {

    heroTitle.textContent = "";

    let typingIndex = 0;

    const typingTimer = setInterval(() => {

        heroTitle.textContent =
            originalTitle.slice(0, typingIndex + 1);

        typingIndex++;

        if (typingIndex >= originalTitle.length) {

            clearInterval(typingTimer);

        }

    }, 100);

}


// ===========================================
// 25. BONUS - 시스템 다크 모드 감지
// ===========================================

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

const applySystemTheme = () => {

    try {

        const savedTheme = localStorage.getItem("theme");

        // 사용자가 직접 선택한 테마를 우선 적용
        if (savedTheme === "light" ||
            savedTheme === "dark") {

            return;

        }

    } catch (error) {

        console.warn("저장된 테마 확인 실패", error);

    }

    currentTheme = systemTheme.matches
        ? "dark"
        : "light";

    applyTheme();

};

applySystemTheme();

systemTheme.addEventListener("change", applySystemTheme);
