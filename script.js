
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    function toggleTheme() {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'dark');
        }
    }

    themeToggle.addEventListener('click', toggleTheme);

    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    const adminModal = document.getElementById('admin-modal');
    const adminPassInput = document.getElementById('admin-pass');
    const adminSuccess = document.getElementById('admin-success');

    window.showAdminModal = function() {
        adminModal.classList.remove('hidden');
        adminModal.classList.add('show');
        adminPassInput.value = '';
        adminSuccess.classList.add('hidden');
        adminPassInput.focus();
    };

    window.closeAdminModal = function() {
        adminModal.classList.remove('show');
        setTimeout(() => {
            adminModal.classList.add('hidden');
        }, 300);
        adminSuccess.classList.add('hidden');
    };

    window.loginAdmin = function() {
        const password = adminPassInput.value.trim();

        if (password.length >= 4) {
            adminSuccess.classList.remove('hidden');
        } else {
            alert("Parol kamida 4 ta belgidan iborat bo'lishi kerak.");
        }
    };

    window.addProjectDemo = function() {
        alert(" Yangi loyiha muvaffaqiyatli qo'shildi (Demo versiya).\n\nReal versiyada bu qism backend bilan ulanadi.");
        closeAdminModal();
    };

    adminModal.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            closeAdminModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && adminModal.classList.contains('show')) {
            closeAdminModal();
        }
    });

    const projects = [
        {
            title: "Sensorika sayt-1",
            description: "",
            link: "https://xayrullayevxondamir360-ai.github.io/rteredtredt/"
        },
        {
            title: "Marvel sayti",
            description: "O'zbek tilini qo'llab-quvvatlovchi sun'iy intellektga asoslangan suhbat bot.",
            link: "https://xayrullayevxondamir360-ai.github.io/xondamir1/"
        },
        {
            title: "Sensorika sayt-2",
            description: "Sensorika Saytida responsive va dark light mode.",
            link: "https://xayrullayevxondamir360-ai.github.io/rteredtredt/"
        }
    ];

    function renderProjects() {
        const container = document.getElementById('projects-grid');
        container.innerHTML = '';

        projects.forEach(project => {
            const projectHTML = `
                <div class="project-card">
                    <h3 class="text-xl font-semibold mb-4">${project.title}</h3>
                    <p class="text-zinc-400 mb-6 leading-relaxed">${project.description}</p>
                    <a href="${project.link}" 
                       target="_blank"
                       class="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
                        GitHub'da ko'rish 
                        <i class="fas fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            `;
            container.innerHTML += projectHTML;
        });
    }

    const skills = [
        "JavaScript", "Kwork", "Figma", "Phython", 
        "Word", "Excel", "PowerPoint", "Git & GitHub", 
    ];

    function renderSkills() {
        const container = document.getElementById('skills-container');
        container.innerHTML = '';

        skills.forEach(skill => {
            const skillHTML = `
                <div class="skill-item">
                    ${skill}
                </div>
            `;
            container.innerHTML += skillHTML;
        });
    }

    function init() {
        renderProjects();
        renderSkills();

    }

    init();
});