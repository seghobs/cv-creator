document.addEventListener('DOMContentLoaded', () => {
    // --- Kişisel Bilgiler Binding ---
    const mappings = [
        { input: 'inputName', preview: 'previewName' },
        { input: 'inputTitle', preview: 'previewTitle' },
        { input: 'inputPhone', preview: 'previewPhone' },
        { input: 'inputEmail', preview: 'previewEmail' },
        { input: 'inputLocation', preview: 'previewLocation' },
        { input: 'inputWeb', preview: 'previewWeb' },
        { input: 'inputSummary', preview: 'previewSummary' }
    ];

    mappings.forEach(map => {
        const input = document.getElementById(map.input);
        const preview = document.getElementById(map.preview);

        if (input && preview) {
            input.addEventListener('input', (e) => {
                preview.textContent = e.target.value;
                if (map.input === 'inputName') updateInitials(e.target.value);
            });
        }
    });

    function updateInitials(name) {
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        document.getElementById('previewInitials').textContent = initials || 'CV';
    }

    // --- Profil Resmi ---
    const imgInput = document.getElementById('inputImage');
    const previewImg = document.getElementById('previewImage');
    const previewInitials = document.getElementById('previewInitials');

    if (imgInput) {
        imgInput.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    previewImg.src = e.target.result;
                    previewImg.style.display = 'block';
                    previewInitials.style.display = 'none';
                }
                reader.readAsDataURL(file);
            } else {
                // Dosya seçilmezse eski haline dön
                previewImg.src = '';
                previewImg.style.display = 'none';
                previewInitials.style.display = 'block';
            }
        });
    }

    // --- Deneyim Yönetimi ---
    const expList = document.getElementById('experienceList');
    const addExpBtn = document.getElementById('addExperience');

    // Varsayılan bir deneyim ekle
    addExperienceItem('Tech Solutions', 'Senior Developer', '2020 - Günümüz', 'Yüksek trafikli e-ticaret platformlarının geliştirilmesi ve bakımı.');

    addExpBtn.addEventListener('click', () => {
        addExperienceItem();
    });

    function addExperienceItem(comp = '', role = '', date = '', desc = '') {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.innerHTML = `
            <div class="input-group">
                <input type="text" placeholder="Şirket Adı" class="exp-comp" value="${comp}">
            </div>
            <div class="row">
                <div class="input-group">
                    <input type="text" placeholder="Pozisyon" class="exp-role" value="${role}">
                </div>
                <div class="input-group">
                    <input type="text" placeholder="Tarih" class="exp-date" value="${date}">
                </div>
            </div>
            <div class="input-group">
                <textarea placeholder="İş Tanımı" rows="2" class="exp-desc">${desc}</textarea>
            </div>
            <button type="button" class="remove-btn">Sil</button>
        `;

        // Silme butonu
        div.querySelector('.remove-btn').addEventListener('click', () => {
            div.remove();
            renderExperience();
        });

        // Event delegation yerine her inputa listener ekleyelim garanti olsun
        const inputs = div.querySelectorAll('input, textarea');
        inputs.forEach(inp => inp.addEventListener('input', renderExperience));

        expList.appendChild(div);
        renderExperience();
    }

    function renderExperience() {
        const previewContainer = document.getElementById('previewExperience');
        previewContainer.innerHTML = '';

        const items = expList.querySelectorAll('.dynamic-item');
        items.forEach(item => {
            const comp = item.querySelector('.exp-comp').value;
            const role = item.querySelector('.exp-role').value;
            const date = item.querySelector('.exp-date').value;
            const desc = item.querySelector('.exp-desc').value;

            if (comp || role) { // Sadece boş değilse göster
                const previewItem = document.createElement('div');
                previewItem.className = 'timeline-item';
                previewItem.innerHTML = `
                    <div class="timeline-header">
                        <h4>${role}</h4>
                        <span class="date">${date}</span>
                    </div>
                    <span class="subtitle">${comp}</span>
                    <p>${desc}</p>
                `;
                previewContainer.appendChild(previewItem);
            }
        });
    }

    // --- Eğitim Yönetimi ---
    const eduList = document.getElementById('educationList');
    const addEduBtn = document.getElementById('addEducation');

    // Varsayılan eğitim
    addEducationItem('İstanbul Teknik Üniversitesi', 'Bilgisayar Mühendisliği', '2016 - 2020', '3.50 not ortalaması ile mezun.');

    addEduBtn.addEventListener('click', () => addEducationItem());

    function addEducationItem(school = '', degree = '', date = '', desc = '') {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.innerHTML = `
            <div class="input-group">
                <input type="text" placeholder="Okul / Üniversite" class="edu-school" value="${school}">
            </div>
            <div class="row">
                <div class="input-group">
                    <input type="text" placeholder="Bölüm / Derece" class="edu-degree" value="${degree}">
                </div>
                <div class="input-group">
                    <input type="text" placeholder="Tarih" class="edu-date" value="${date}">
                </div>
            </div>
            <button type="button" class="remove-btn">Sil</button>
        `;

        div.querySelector('.remove-btn').addEventListener('click', () => {
            div.remove();
            renderEducation();
        });

        const inputs = div.querySelectorAll('input');
        inputs.forEach(inp => inp.addEventListener('input', renderEducation));

        eduList.appendChild(div);
        renderEducation();
    }

    function renderEducation() {
        const previewContainer = document.getElementById('previewEducation');
        previewContainer.innerHTML = '';

        const items = eduList.querySelectorAll('.dynamic-item');
        items.forEach(item => {
            const school = item.querySelector('.edu-school').value;
            const degree = item.querySelector('.edu-degree').value;
            const date = item.querySelector('.edu-date').value;

            if (school || degree) {
                const previewItem = document.createElement('div');
                previewItem.className = 'timeline-item';
                previewItem.innerHTML = `
                   <div class="timeline-header">
                        <h4>${degree}</h4>
                        <span class="date">${date}</span>
                    </div>
                    <span class="subtitle">${school}</span>
                `;
                previewContainer.appendChild(previewItem);
            }
        });
    }

    // --- Yetenek Yönetimi ---
    const skillsList = document.getElementById('skillsList');
    const addSkillBtn = document.getElementById('addSkill');

    // Varsayılan yetenekler
    ['JavaScript', 'React', 'Node.js', 'Python', 'UI/UX Design'].forEach(s => addSkillItem(s));

    addSkillBtn.addEventListener('click', () => addSkillItem());

    function addSkillItem(val = '') {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.style.padding = '1rem'; // Diğerleriyle uyumlu padding

        // Input-group wrapper ekleyerek CSS stillerini miras almasını sağlıyoruz
        div.innerHTML = `
            <div class="row" style="align-items: flex-end;">
                <div class="input-group" style="margin-bottom: 0;">
                    <label style="display:none">Yetenek</label>
                    <input type="text" placeholder="Yetenek (Örn: JavaScript)" class="skill-val" value="${val}">
                </div>
                <button type="button" class="remove-btn" style="margin-top:0; height: 45px; width: 45px; display: flex; align-items: center; justify-content: center;"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;

        div.querySelector('.remove-btn').addEventListener('click', () => {
            div.remove();
            renderSkills();
        });

        div.querySelector('input').addEventListener('input', renderSkills);

        skillsList.appendChild(div);
        renderSkills();
    }

    function renderSkills() {
        const previewContainer = document.getElementById('previewSkills');
        previewContainer.innerHTML = '';

        const items = skillsList.querySelectorAll('.dynamic-item input');
        items.forEach(inp => {
            if (inp.value.trim()) {
                const span = document.createElement('span');
                span.textContent = inp.value;
                previewContainer.appendChild(span);
            }
        });
    }

    // --- Yazdırma ---
    document.getElementById('printBtn').addEventListener('click', () => {
        alert("Lütfen yazdırma penceresinde 'Arka Plan Grafikleri' (Background Graphics) seçeneğinin İŞARETLİ olduğundan emin olun, aksi takdirde renkler çıkmayacaktır.");
        window.print();
    });
});
