/* ========================================
   阿根廷葡萄酒网站 - JavaScript交互
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // 滚动时导航栏样式变化
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.style.background = 'rgba(255,255,255,0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        }
    });

    // 移动端菜单切换
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');

        // 汉堡菜单动画
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // 点击导航链接后关闭移动端菜单
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 滚动动画 - 元素进入视口时添加动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 为需要动画的元素添加初始样式并观察
    const animatedElements = document.querySelectorAll(
        '.geo-card, .culture-item, .timeline-item, .habit-card, ' +
        '.variety-card, .region-card, .winery-card, .food-card, ' +
        '.why-card, .info-item, .attraction-card, .product-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 表单提交处理
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 获取表单数据
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // 模拟提交成功
            alert('感谢您的留言！我们会尽快与您联系。');
            this.reset();
        });
    }

    // 导航高亮当前section
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // 时间线动画
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });

    // 产区卡片悬停效果增强
    const regionCards = document.querySelectorAll('.region-card');
    regionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(15px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });

    // 酒庄卡片点击效果
    const wineryCards = document.querySelectorAll('.winery-card');
    wineryCards.forEach(card => {
        card.addEventListener('click', function() {
            // 可以在这里添加跳转到酒庄详情页的逻辑
            console.log('酒庄卡片被点击');
        });
    });

    // 返回顶部功能（可选）
    const scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // 打印欢迎信息
    console.log('%c🍷 Vino Argentino', 'font-size: 24px; color: #722F37; font-weight: bold;');
    console.log('%c探索安第斯山脉的葡萄酒奇迹', 'font-size: 14px; color: #666;');

    // ========================================
    // 探戈音乐播放器
    // ========================================
    const musicToggle = document.getElementById('musicToggle');
    const musicInfo = document.getElementById('musicInfo');
    const tangoAudio = document.getElementById('tangoAudio');
    const volumeSlider = document.getElementById('volumeSlider');

    if (musicToggle && tangoAudio) {
        // 设置初始音量
        tangoAudio.volume = 0.3;

        // 播放/暂停切换
        musicToggle.addEventListener('click', function() {
            if (tangoAudio.paused) {
                tangoAudio.play().then(() => {
                    musicToggle.classList.add('playing');
                    musicInfo.classList.add('show');
                }).catch(err => {
                    console.log('音频播放需要用户交互:', err);
                });
            } else {
                tangoAudio.pause();
                musicToggle.classList.remove('playing');
            }
        });

        // 音量控制
        if (volumeSlider) {
            volumeSlider.addEventListener('input', function() {
                const volume = this.value / 100;
                tangoAudio.volume = volume;
                // 更新滑块背景
                this.style.background = `linear-gradient(to right, #4AADE8 ${this.value}%, #ddd ${this.value}%)`;
            });
        }

        // 音频结束时的处理（虽然设置了loop，但以防万一）
        tangoAudio.addEventListener('ended', function() {
            musicToggle.classList.remove('playing');
        });

        // 点击页面其他地方时隐藏音乐信息
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.music-player')) {
                // 不隐藏，保持显示状态
            }
        });
    }
});
