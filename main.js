/*---header---*/
const header = document.querySelector("#header");
const gnbItems = document.querySelectorAll(".gnb_menu > li");
const subMenus = document.querySelectorAll(".list_out");


/* 모든 submenu 닫기 */
function closeSubmenus(){
    subMenus.forEach((menu)=>{
        menu.classList.remove("show");
    });
}

/* header 높이 계산 */
function setHeaderHeight(submenu){
    if(submenu){
        const subHeight = submenu.offsetHeight;
        header.style.height = `${120 + subHeight}px`;
    }else{
        header.style.height = "88px";
    }
}

/* 메뉴 hover */
gnbItems.forEach((item)=>{
    item.addEventListener("mouseenter",()=>{
        header.classList.add("active");
        closeSubmenus();
        const submenu = item.querySelector(".list_out");
        if(submenu){
            submenu.classList.add("show");
        }
        setHeaderHeight(submenu);
    });
});

/* header 영역 나가면 */
header.addEventListener("mouseleave",()=>{
    closeSubmenus();
    header.style.height = "90px";
    if(window.scrollY === 0 && !searchOverlay.classList.contains("active") && !hamOverlay.classList.contains("active")){
        header.classList.remove("active");
    }
});

/* 스크롤 시 header 흰색 */
window.addEventListener("scroll",()=>{
    if(window.scrollY > 0){
        header.classList.add("active");
    }else{
        /* 검색이나 햄버거가 열려있으면 투명으로 바꾸지 않음 */
        if(!header.matches(":hover") && !searchOverlay.classList.contains("active") && !hamOverlay.classList.contains("active")){
            header.classList.remove("active");
        }
    }
});

/*---------- 언어 선택 아코디언 ----------*/
const langWrap = document.querySelector(".lang_wrap");
const langBtn = document.querySelector(".lang_btn");

langBtn.addEventListener("click", (e) => {
    e.stopPropagation();    /* 클릭 이벤트가 document까지 올라가는 것 막음 */
    langWrap.classList.toggle("open");
});

/* 언어 외부 클릭 시 닫기 */
document.addEventListener("click", () => {
    langWrap.classList.remove("open");
});

/*---------- 검색 오버레이 ----------*/
const searchBtn = document.querySelector(".search_btn");
const searchOverlay = document.querySelector(".search_overlay");
const searchClose = document.querySelector(".search_close");
const searchInput = document.querySelector(".search_overlay input");

searchBtn.addEventListener("click", () => {
    /* 햄버거가 열려있으면 먼저 닫기 */
    hamOverlay.classList.remove("active");
    hamBtn.classList.remove("open");
    gnbMenu.classList.remove("hide");

    searchOverlay.classList.add("active");
    header.classList.add("active");    /* 검색 열릴 때 헤더 흰 배경 추가 */
    setTimeout(() => {
        searchInput.focus();
    }, 400);
});

searchClose.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
    if (window.scrollY === 0) {
        header.classList.remove("active");    /* 최상단이면 투명으로 복귀 */
    }
});

/* ESC 키로 닫기 */
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        searchOverlay.classList.remove("active");
        hamOverlay.classList.remove("active");
        hamBtn.classList.remove("open");
        gnbMenu.classList.remove("hide");
        document.body.style.overflow = '';  
    }
});

// 햄버거 버튼
const hamBtn = document.getElementById('hamburger-menu');
const hamOverlay = document.querySelector('.ham_overlay');
const gnbMenu = document.querySelector('.gnb_menu'); 

hamBtn.addEventListener('click', function () {
    searchOverlay.classList.remove("active");

    hamBtn.classList.toggle('open');
    hamOverlay.classList.toggle('active');
    gnbMenu.classList.toggle('hide');

    header.classList.add('active');
    if (hamOverlay.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

/*----------section1----*/
const section1 = document.querySelector(".section1");

function checkSection1(){
    const pos = section1.getBoundingClientRect();

    if(pos.top < window.innerHeight * 0.8 && pos.bottom > 0){
        section1.classList.add("active");
    }else{
        section1.classList.remove("active");
    }
}
window.addEventListener("scroll", checkSection1);
window.addEventListener("load", checkSection1);

/*----------section2----*/
const HEADER_H = 88;
const OFFSET = 20;

// 각 항목마다 [애니메이션 클래스 붙을 요소, 위치 기준으로 쓸 요소] 따로 지정
const sec2Items = [
    {
        anim: document.querySelector("#section .section2 .sec1_title"),
        trigger: document.querySelector("#section .section2 .sec1_title"),
        isTitle: true
    },
    {
        anim: document.querySelector("#section .section2 .sec1-img1"),
        trigger: document.querySelector("#section .section2 .sec1-img1 .img1"),
    },
    {
        anim: document.querySelector("#section .section2 .sec1-img2"),
        trigger: document.querySelector("#section .section2 .sec1-img2 .img2"),
    },
    {
        anim: document.querySelector("#section .section2 .sec1-img3"),
        trigger: document.querySelector("#section .section2 .sec1-img3 .img3"),
    },
    {
        anim: document.querySelector("#section .section2 .sec1-img4"),
        trigger: document.querySelector("#section .section2 .sec1-img4 .img4-titWrap"),
    },
    {
        anim: document.querySelector("#section .section2 .sec1-img5"),
        trigger: document.querySelector("#section .section2 .sec1-img5 .img5"),
    },
];

function checkSec2() {
    sec2Items.forEach((item) => {
        if (!item.anim || !item.trigger) return;

        const rect = item.trigger.getBoundingClientRect();
        const winH = window.innerHeight;
        const topTrigger = item.isTitle ? HEADER_H : OFFSET;

        // 화면 안에 들어왔을 때
        const isVisible =
            rect.top < winH - topTrigger &&
            rect.top + (rect.height * 0.7) > 0;

        // 요소 bottom이 화면 상단에 닿았을 때
        const isPastTop = rect.top + (rect.height * 0.6) <= 0;

        if (isVisible) {
            item.anim.classList.remove("hide-up");
            item.anim.classList.add("visible");
        } else if (isPastTop) {
            item.anim.classList.remove("visible");
            item.anim.classList.add("hide-up");
        } else {
            item.anim.classList.remove("visible");
            item.anim.classList.remove("hide-up");
        }
    });
}

window.addEventListener("scroll", checkSec2);
window.addEventListener("load", checkSec2);

/*------section3(비디오)----*/
const videoBox = document.querySelector(".videoBox");
const cover = document.querySelector(".videoCover");
const gnb = document.querySelector("header"); // ⭐ gnb 선택자 맞게 수정

// 클릭 이벤트
cover.addEventListener("click", () => {
    videoBox.classList.add("play");
});

// 스크롤 이벤트
window.addEventListener("scroll", () => {
    const videoTop = videoBox.getBoundingClientRect().top;
    const gnbBottom = gnb.getBoundingClientRect().bottom;

    if (gnbBottom > videoTop) {
        videoBox.classList.add("play");
    }
});

/*----section4------*/
const cards = Array.from(document.querySelectorAll("#section .section4 .card"));
const totalCount = document.querySelector(".total_count");
const thisCount = document.querySelector(".this_count");

let current = 0;                   // 현재 앞에 보이는 카드 인덱스
const total = cards.length;        // 전체 카드 수

// 카운트 초기화
totalCount.textContent = total;

// 클래스 이름 정의
const CLASS_ACTIVE  = "is-active";
const CLASS_BEHIND1 = "is-behind1";
const CLASS_BEHIND2 = "is-behind2";
const CLASS_FLY_R   = "fly-out-right";
const CLASS_FLY_L   = "fly-out-left";

/* 모든 카드에서 상태 클래스 전부 제거 */
function clearAllClasses() {
    cards.forEach((card) => {
        card.classList.remove(
            CLASS_ACTIVE,
            CLASS_BEHIND1,
            CLASS_BEHIND2,
            CLASS_FLY_R,
            CLASS_FLY_L
        );
    });
}

/* 카드 상태 렌더링 (current 기준으로 클래스 배분) */
function renderCards() {
    clearAllClasses();

    // 현재(앞) 카드
    cards[current].classList.add(CLASS_ACTIVE);

    // 뒤에 있는 카드들 (1단계, 2단계)
    const behind1 = (current + 1) % total;
    const behind2 = (current + 2) % total;

    cards[behind1].classList.add(CLASS_BEHIND1);
    cards[behind2].classList.add(CLASS_BEHIND2);

    // 카운트 업데이트
    thisCount.textContent = current + 1;
}

/* 처음 실행 */
renderCards();

/* next 버튼 */
document.querySelector(".section4 .nextBtn").addEventListener("click", () => {
    const flyCard = cards[current];           // 현재 카드 (날아갈 카드)

    // 날아가는 클래스 추가
    flyCard.classList.add(CLASS_FLY_R);

    // 다음 카드로 current 이동
    current = (current + 1) % total;

    // 애니메이션이 끝나면 (0.5s) 상태 재정렬
    setTimeout(() => {
        renderCards();
    }, 500);
});

/* prev 버튼 */
document.querySelector(".section4 .prevBtn").addEventListener("click", () => {
    const flyCard = cards[current];

    flyCard.classList.add(CLASS_FLY_L);

    current = (current - 1 + total) % total;

    setTimeout(() => {
        renderCards();
    }, 500);
});

/*---------- btn_top ----------*/
const btnTop = document.querySelector(".btn_top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        btnTop.style.opacity = "1";
        btnTop.style.pointerEvents = "auto";   // 클릭 가능
    } else {
        btnTop.style.opacity = "0";
        btnTop.style.pointerEvents = "none";   // 클릭 불가
    }
});

btnTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
