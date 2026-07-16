document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide-section');
    const navItems = document.querySelectorAll('.nav-item');
    const currentSlideNum = document.getElementById('current-slide-num');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnTop = document.getElementById('btn-top');
    
    let activeSlideIndex = 0;

    // --- 1. Intersection Observer로 현재 활성화된 슬라이드 인덱스 감지 ---
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -50% 0px', // 화면 중간쯤에 걸칠 때 감지되도록 설정
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const slideId = entry.target.id;
                const slideIndex = parseInt(slideId.split('-')[1]) - 1;
                activeSlideIndex = slideIndex;
                
                // 인디케이터 업데이트
                currentSlideNum.textContent = activeSlideIndex + 1;
                
                // 좌측 메뉴 활성화 업데이트 (현재 슬라이드가 속한 프로젝트 감지)
                updateActiveMenu(entry.target);
            }
        });
    }, observerOptions);

    slides.forEach(slide => observer.observe(slide));

    // --- 2. 현재 슬라이드가 속한 프로젝트 영역에 따라 메뉴 활성화 ---
    function updateActiveMenu(currentSlide) {
        const parentGroup = currentSlide.closest('.project-group');
        if (!parentGroup) return;
        
        const groupId = parentGroup.id; // section-intro, section-project1, etc.
        const targetType = groupId.replace('section-', '');
        
        navItems.forEach(item => {
            if (item.getAttribute('data-target') === targetType) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // --- 3. 컨트롤러 버튼 동작 (이전/다음/TOP) ---
    btnPrev.addEventListener('click', () => {
        if (activeSlideIndex > 0) {
            scrollToSlide(activeSlideIndex - 1);
        }
    });

    btnNext.addEventListener('click', () => {
        if (activeSlideIndex < slides.length - 1) {
            scrollToSlide(activeSlideIndex + 1);
        }
    });

    btnTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    function scrollToSlide(index) {
        if (index < 0 || index >= slides.length) return;
        
        const targetSlide = slides[index];
        const offset = 80; // 상단 여백 고려
        const targetPosition = targetSlide.getBoundingClientRect().top + window.scrollY - offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }

    // --- 4. 키보드 내비게이션 지원 ---
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault(); // 기본 스크롤 동작 방지
            if (activeSlideIndex < slides.length - 1) {
                scrollToSlide(activeSlideIndex + 1);
            }
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            if (activeSlideIndex > 0) {
                scrollToSlide(activeSlideIndex - 1);
            }
        } else if (e.key === 'Home') {
            e.preventDefault();
            scrollToSlide(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            scrollToSlide(slides.length - 1);
        }
    });

    // --- 5. 사이드바 메뉴 클릭 시 부드러운 스크롤 이동 ---
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offset = 40;
                const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
