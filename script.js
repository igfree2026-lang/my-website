// استعادة الملفات المحفوظة من ذاكرة المتصفح أو إنشاء مصفوفة فارغة
let files = JSON.parse(localStorage.getItem('hc_configs')) || [];

// وظيفة التنقل للأقسام
function showCategory(category) {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('categoryPage').classList.remove('hidden');
    
    const titles = { 'ima': 'ملفات IMA', 'orange': 'ملفات ORANGE', 'inwi': 'ملفات INWI' };
    document.getElementById('catTitle').innerText = titles[category];
    
    renderFiles(category);
}

// العودة للرئيسية
function goHome() {
    document.getElementById('categoryPage').classList.add('hidden');
    document.getElementById('uploadPage').classList.add('hidden');
    document.getElementById('homePage').classList.remove('hidden');
}

// عرض لوحة الإدارة
function showAdminPanel() {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('uploadPage').classList.remove('hidden');
    document.getElementById('lockScreen').classList.remove('hidden');
    document.getElementById('uploadForm').classList.add('hidden');
}

// عرض قائمة الملفات
function renderFiles(category) {
    const listContainer = document.getElementById('fileList');
    listContainer.innerHTML = '';
    
    const filtered = files.filter(f => f.category === category);
    
    if (filtered.length === 0) {
        listContainer.innerHTML = '<p style="text-align:center; color:#94a3b8;">لا توجد ملفات متوفرة حالياً.</p>';
        return;
    }

    filtered.forEach(file => {
        const div = document.createElement('div');
        div.className = 'file-item';
        div.innerHTML = `
            <div>
                <strong>${file.name}</strong>
                <div style="font-size:12px; color:#94a3b8;">بتاريخ: ${file.date}</div>
            </div>
            <a href="${file.url}" target="_blank" class="download-link">تحميل</a>
        `;
        listContainer.appendChild(div);
    });
}

// فتح قفل لوحة الإدارة
function unlockAdmin() {
    const pass = document.getElementById('adminPass').value;
    if (pass === "1234") { // كلمة السر الافتراضية
        document.getElementById('lockScreen').classList.add('hidden');
        document.getElementById('uploadForm').classList.remove('hidden');
    } else {
        alert("كلمة المرور غير صحيحة!");
    }
}

// معالجة نموذج الرفع
document.getElementById('uploadForm').onsubmit = (e) => {
    e.preventDefault();
    
    const newFile = {
        name: document.getElementById('fileName').value,
        category: document.getElementById('fileCat').value,
        url: document.getElementById('fileUrl').value,
        date: new Date().toLocaleDateString('ar-EG')
    };

    files.push(newFile);
    localStorage.setItem('hc_configs', JSON.stringify(files)); // حفظ دائم في المتصفح
    
    alert("تم النشر بنجاح!");
    document.getElementById('uploadForm').reset();
    goHome();
};