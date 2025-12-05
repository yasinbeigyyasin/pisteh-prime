// --- Mobile Menu Logic ---
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu'); // Ensure you have this ID in your HTML if using mobile menu

if(btn) {
     btn.addEventListener('click', () => {
        // Toggle logic here if needed
    });
}
// --- Smooth Scroll Setup (Lenis) ---
const lenis = new Lenis({
    duration: 3,         // قبلاً 1.5 بود. افزایش به 3 یعنی اسکرول خیلی نرم‌تر و کندتر متوقف می‌شود
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical', 
    gestureDirection: 'vertical', 
    smooth: true,
    mouseMultiplier: 0.7, // قبلاً 1 بود. کاهش این عدد باعث می‌شود با چرخاندن موس، صفحه کمتر بپرد
    smoothTouch: false,  
    touchMultiplier: 2,
});

// اتصال انیمیشن اسکرول به فریم‌ریت مرورگر
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// اتصال لینک‌های داخلی به اسکرول نرم
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        lenis.scrollTo(this.getAttribute('href'));
    });
});
// --- Hero Slider Logic (No Auto Play) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

function showSlide(index) {
    // مدیریت چرخش اسلایدها (لوپ شدن)
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;

    // حذف کلاس active از همه
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // اضافه کردن کلاس active به اسلاید جاری
    // چک میکنیم اسلاید وجود داشته باشد تا ارور ندهد
    if(slides[currentSlide]) {
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
}
// --- Scroll Reveal Animation (Intersection Observer) ---
// این کد المان‌هایی که کلاس reveal-item دارند را رصد می‌کند

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // اگر المان وارد کادر دید شد
        if (entry.isIntersecting) {
            // اضافه کردن کلاس active برای اجرای انیمیشن CSS
            entry.target.classList.add('active');
            
            // (اختیاری) اگر می‌خواهید انیمیشن فقط یکبار اجرا شود، خط زیر را فعال کنید:
            // revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15, // وقتی ۱۵ درصد المان دیده شد انیمیشن شروع شود
    rootMargin: "0px 0px -50px 0px" // کمی حاشیه از پایین برای تاخیر
});

// انتخاب تمام المان‌هایی که باید انیمیشن داشته باشند
document.querySelectorAll('.reveal-item').forEach((item) => {
    revealObserver.observe(item);
});

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}