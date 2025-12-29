// دیتابیس ساده‌شده ماه‌های تولد
const monthData = {
    "farvardin": { name: "فروردین", zodiac: "حمل", stone: "الماس", traits: "جسور و رهبر" },
    "ordibehesht": { name: "اردیبهشت", zodiac: "ثور", stone: "زمرد", traits: "پایدار و هنرمند" },
    "khordad": { name: "خرداد", zodiac: "جوزا", stone: "مروارید", traits: "کنجکاو و اجتماعی" },
    "tir": { name: "تیر", zodiac: "سرطان", stone: "یاقوت", traits: "حساس و خانوادگی" },
    "mordad": { name: "مرداد", zodiac: "اسد", stone: "کهربا", traits: "بخشنده و خلاق" },
    "shahrivar": { name: "شهریور", zodiac: "سنبله", stone: "یاقوت کبود", traits: "منظم و تحلیلگر" },
    "mehr": { name: "مهر", zodiac: "میزان", stone: "اپال", traits: "منصف و اجتماعی" },
    "aban": { name: "آبان", zodiac: "عقرب", stone: "توپاز", traits: "مرموز و قدرتمند" },
    "azar": { name: "آذر", zodiac: "قوس", stone: "فیروزه", traits: "ماجراجو و خوشبین" },
    "dey": { name: "دی", zodiac: "جدی", stone: "عقیق", traits: "مسئولیت‌پذیر و جاه‌طلب" },
    "bahman": { name: "بهمن", zodiac: "دلو", stone: "یشم", traits: "مستقل و نوآور" },
    "esfand": { name: "اسفند", zodiac: "حوت", stone: "آمیتیست", traits: "خیال‌پرداز و هنرمند" }
};

// دیتابیس داستان‌های تصادفی (همه در یک آرایه)
const randomStories = [
    // داستان‌های فلسفی
    "{name}، متولد {month}، همیشه می‌پرسید: «معنای واقعی زندگی چیست؟» یک روز پیرمردی به او گفت: «زندگی مثل رود است، فقط در جریان بودن مهم است.» از آن روز {name} فهمید مهم نیست کجا می‌رسی، مهم این است که در حرکت باشی.",
    
    // داستان‌های معماگونه
    "{name} هرگز نفهمید چرا آن نامه ناشناس به دستش رسید. داخلش فقط یک {stone} و یک نقشه بود. سال‌ها بعد فهمید آن نقشه به گنجی اشاره داشت که همیشه درون خودش بود.",
    
    // داستان‌های طنز تلخ
    "همه فکر می‌کردند {name}، متولد {month}، خوشبخت‌ترین فرد است. تا اینکه یک روز فهمیدند خوشبختی واقعی را وقتی تجربه کرده که فکر می‌کرده بدبخت است. زندگی پر از این طنزهای تلخ است.",
    
    // داستان‌های بازگشت
    "{name} سال‌ها دور از خانه بود. وقتی برگشت، فهمید همه چیز همان‌جاست که بوده، فقط نگاهش تغییر کرده. گاهی باید دور بزنی تا نقطه شروع را ببینی.",
    
    // داستان‌های واقع‌گرا
    "برخلاف فیلم‌ها، {name} قهرمان نشد. {zodiac} به کمکش نیامد. فقط زندگی ادامه یافت. و شاید این خودش بزرگ‌ترین درس بود: زندگی همیشه قهرمانانه نیست، اما همیشه ادامه دارد.",
    
    // داستان‌های شاعرانه
    "ای {name}، ای متولد {month}\nوجود تو همچون {stone} گرانبهاست\nدر آسمان زندگی\nستاره‌ای هستی که همیشه می‌درخشد\n\nآخر که برف پیری نشست بر موهایت\nبدان که هر تارش\nخاطره‌ای است از تو برای جهان",
    
    // داستان‌های شخصی‌سازی شده
    "به عنوان یک {age} {gender} متولد {month}، {name} ویژگی‌های خاص خود را داشت: {traits}. یک روز تصمیم گرفت از این ویژگی‌ها استفاده کند و دنیای خودش را تغییر دهد.",
    
    // داستان ماجراجویی
    "{name} که همیشه {traits} بود، یک روز تصمیم گرفت ماجراجویی بزرگی را شروع کند. با خودش فکر کرد: «اگر نه الان، پس کی؟ اگر نه من، پس کی؟» و سفرش را آغاز کرد.",
    
    // داستان عاشقانه
    "نگاه {name} همیشه پر از سوال بود. تا اینکه چشمانی را دید که در آنها پاسخ همه سوالاتش بود. عشق اتفاقی بود که در یک روز معمولی {month} افتاد.",
    
    // داستان موفقیت
    "کسی فکر نمی‌کرد {name}، این {age} {gender} متولد {month}، بتواند به چنین موفقیتی برسد. اما او با ویژگی‌های {traits} خودش، راهی جدید ایجاد کرد."
];

// المنت‌های DOM
const nameInput = document.getElementById('nameInput');
const clearBtn = document.getElementById('clearBtn');
const birthMonth = document.getElementById('birthMonth');
const generateBtn = document.getElementById('generateBtn');
const horoscopeSection = document.getElementById('horoscopeSection');
const horoscopeCard = document.getElementById('horoscopeCard');
const resultSection = document.getElementById('resultSection');
const resultText = document.getElementById('resultText');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
const newStoryBtn = document.getElementById('newStoryBtn');
const saveStoryBtn = document.getElementById('saveStoryBtn');
const loading = document.getElementById('loading');

// وضعیت فعلی
let currentAge = 'young';
let currentGender = 'female';
let currentEnding = 'poetic';
let currentMonth = '';

// رویدادها
document.querySelectorAll('[data-age]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-age]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentAge = btn.dataset.age;
    });
});

document.querySelectorAll('[data-gender]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gender]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentGender = btn.dataset.gender;
    });
});

document.querySelectorAll('[data-ending]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-ending]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentEnding = btn.dataset.ending;
    });
});

birthMonth.addEventListener('change', function() {
    currentMonth = this.value;
    if (currentMonth) {
        showHoroscope(currentMonth);
    } else {
        horoscopeSection.classList.add('hidden');
    }
});

clearBtn.addEventListener('click', () => {
    nameInput.value = '';
    nameInput.focus();
});

generateBtn.addEventListener('click', generateStory);
newStoryBtn.addEventListener('click', () => {
    resultSection.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
copyBtn.addEventListener('click', copyStory);
shareBtn.addEventListener('click', shareStory);
saveStoryBtn.addEventListener('click', saveStory);

// تابع نمایش فال
function showHoroscope(month) {
    const data = monthData[month];
    if (!data) return;
    
    horoscopeCard.innerHTML = `
        <div class="zodiac-info">
            <div class="zodiac-item">
                <i class="fas fa-gem"></i>
                <strong>سنگ</strong>
                <span>${data.stone}</span>
            </div>
            <div class="zodiac-item">
                <i class="fas fa-star"></i>
                <strong>طالع</strong>
                <span>${data.zodiac}</span>
            </div>
            <div class="zodiac-item">
                <i class="fas fa-user-check"></i>
                <strong>ویژگی</strong>
                <span>${data.traits}</span>
            </div>
            <div class="zodiac-item">
                <i class="fas fa-calendar-alt"></i>
                <strong>ماه</strong>
                <span>${data.name}</span>
            </div>
        </div>
    `;
    
    horoscopeSection.classList.remove('hidden');
}

// تابع تولید داستان تصادفی
function generateStory() {
    const name = nameInput.value.trim();
    
    if (!name) {
        alert('لطفاً نام خود را وارد کنید! ✨');
        nameInput.focus();
        return;
    }
    
    if (!currentMonth) {
        alert('لطفاً ماه تولد خود را انتخاب کنید! 🌙');
        birthMonth.focus();
        return;
    }
    
    loading.classList.remove('hidden');
    resultSection.classList.add('hidden');
    
    setTimeout(() => {
        // انتخاب تصادفی یک داستان
        const randomIndex = Math.floor(Math.random() * randomStories.length);
        let story = randomStories[randomIndex];
        
        // جایگذاری اطلاعات
        const monthInfo = monthData[currentMonth];
        const ageText = getAgeText(currentAge);
        const genderText = getGenderText(currentGender);
        
        story = story
            .replace(/{name}/g, name)
            .replace(/{month}/g, monthInfo.name)
            .replace(/{zodiac}/g, monthInfo.zodiac)
            .replace(/{stone}/g, monthInfo.stone)
            .replace(/{traits}/g, monthInfo.traits)
            .replace(/{age}/g, ageText)
            .replace(/{gender}/g, genderText);
        
        resultText.textContent = story;
        
        loading.classList.add('hidden');
        resultSection.classList.remove('hidden');
        
        // اسکرول به نتیجه
        resultSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // افکت ویژه
        createConfetti();
        
    }, 1500);
}

// توابع کمکی
function getAgeText(age) {
    const ages = {
        child: 'کودک',
        teen: 'نوجوان',
        young: 'جوان',
        middle: 'میانسال',
        senior: 'سالمند'
    };
    return ages[age] || 'جوان';
}

function getGenderText(gender) {
    const genders = {
        male: 'پسر',
        female: 'دختر',
        none: 'فرد'
    };
    return genders[gender] || 'دختر';
}

function createConfetti() {
    const colors = ['#6d28d9', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = '✨';
        confetti.style.position = 'fixed';
        confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-50px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.opacity = '0.9';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
    
    // اضافه کردن انیمیشن confettiFall به استایل
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function copyStory() {
    const text = resultText.textContent;
    navigator.clipboard.writeText(text).then(() => {
        const original = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> کپی شد!';
        copyBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        
        setTimeout(() => {
            copyBtn.innerHTML = original;
            copyBtn.style.background = '';
        }, 2000);
    });
}

function shareStory() {
    if (navigator.share) {
        navigator.share({
            title: `داستان جادویی ${nameInput.value}`,
            text: resultText.textContent.substring(0, 100) + '...',
            url: window.location.href
        });
    } else {
        copyStory();
        alert('✅ داستان کپی شد! حالا می‌تونی توی شبکه‌های اجتماعی به اشتراک بذاری.');
    }
}

function saveStory() {
    const story = {
        name: nameInput.value,
        story: resultText.textContent,
        date: new Date().toLocaleDateString('fa-IR'),
        time: new Date().toLocaleTimeString('fa-IR')
    };
    
    const stories = JSON.parse(localStorage.getItem('magicStories') || '[]');
    stories.unshift(story); // اضافه به ابتدای لیست
    localStorage.setItem('magicStories', JSON.stringify(stories.slice(0, 20))); // فقط ۲۰ تا آخر
    
    saveBtnEffect();
}

function saveBtnEffect() {
    saveStoryBtn.innerHTML = '<i class="fas fa-check"></i> ذخیره شد!';
    saveStoryBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    
    setTimeout(() => {
        saveStoryBtn.innerHTML = '<i class="far fa-bookmark"></i> ذخیره';
        saveStoryBtn.style.background = '';
    }, 2000);
}

// راه‌اندازی اولیه
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Enter برای تولید داستان
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateStory();
    }
});

// افکت هنگام تایپ نام
nameInput.addEventListener('input', function() {
    if (this.value.length > 0) {
        this.style.background = "linear-gradient(90deg, #f3e8ff, #e9d5ff)";
    } else {
        this.style.background = "transparent";
    }
});