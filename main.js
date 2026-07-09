const users = `[
    {
        "id": 12,
        "avatar": "https://randomuser.me/api/portraits/men/32.jpg",
        "first_name": "Bob",
        "last_name": "Bobov",
        "birth_day": "2008-08-18",
        "money": 19999,
        "direction": "Backend Developer",
        "skills": ["Python", "SQL", "FastAPI"],
        "is_worked": false
    },
    {
        "id": 34,
        "avatar": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Ryan_Gosling_by_Gage_Skidmore.jpg/330px-Ryan_Gosling_by_Gage_Skidmore.jpg",
        "first_name": "Rayan",
        "last_name": "Golsing",
        "birth_day": "2004-03-11",
        "money": 21000,
        "direction": "Frontend Developer",
        "skills": ["HTML", "CSS", "JavaScript"],
        "is_worked": true
    },
    {
        "id": 56,
        "avatar": "https://randomuser.me/api/portraits/women/44.jpg",
        "first_name": "Amina",
        "last_name": "Sadykova",
        "birth_day": "2006-11-25",
        "money": 25000,
        "direction": "UI/UX Designer",
        "skills": ["Figma", "Photoshop", "Illustrator"],
        "is_worked": false
    },
    {
        "id": 78,
        "avatar": "https://randomuser.me/api/portraits/men/75.jpg",
        "first_name": "Azamat",
        "last_name": "Temirov",
        "birth_day": "2001-06-09",
        "money": 30000,
        "direction": "Mobile Developer",
        "skills": ["Flutter", "Dart", "Firebase"],
        "is_worked": true
    },
    {
        "id": 90,
        "avatar": "https://randomuser.me/api/portraits/women/68.jpg",
        "first_name": "Aigerim",
        "last_name": "Muratova",
        "birth_day": "2007-02-14",
        "money": 22000,
        "direction": "QA Engineer",
        "skills": ["Manual Testing", "Postman", "Jira"],
        "is_worked": false
    },
    {
        "id": 91,
        "avatar": "https://randomuser.me/api/portraits/men/41.jpg",
        "first_name": "Nursultan",
        "last_name": "Bekov",
        "birth_day": "2003-09-30",
        "money": 28000,
        "direction": "DevOps Engineer",
        "skills": ["Docker", "Linux", "CI/CD"],
        "is_worked": true
    },
    {
        "id": 92,
        "avatar": "https://randomuser.me/api/portraits/women/21.jpg",
        "first_name": "Madina",
        "last_name": "Ermekova",
        "birth_day": "2005-05-12",
        "money": 24000,
        "direction": "Project Manager",
        "skills": ["Scrum", "Trello", "Communication"],
        "is_worked": false
    },
    {
        "id": 93,
        "avatar": "https://randomuser.me/api/portraits/men/63.jpg",
        "first_name": "Islam",
        "last_name": "Turgunov",
        "birth_day": "2002-12-01",
        "money": 27000,
        "direction": "Data Analyst",
        "skills": ["Excel", "SQL", "Power BI"],
        "is_worked": true
    }
]`;

const getAge = (birthDay) => {
    const today = new Date();
    const birthDate = new Date(birthDay);

    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
};
const renderUsers = (users = []) => {
    const container = document.querySelector(".container");
    container.innerHTML = "";

    users.forEach((user) => {
        const {
            first_name,
            last_name,
            birth_day,
            money,
            direction,
            skills,
            is_worked,
            avatar
        } = user;

        const box = document.createElement("div");
        box.className = "user-card";

        box.innerHTML = `
            <div class="user-header">
                <img 
                    class="user-avatar"
                    src="${avatar}" 
                    alt="${first_name} ${last_name}"
                />
                <h2 class="user-name">${first_name} ${last_name}</h2>
            </div>

            <p class="user-info">
                <span class="user-label">Возраст:</span> ${getAge(birth_day)}
            </p>

            <p class="user-info">
                <span class="user-label">Должность:</span> ${direction}
            </p>

            <p class="user-info">
                <span class="user-label">Оклад:</span> ${money.toLocaleString()} сом
            </p>

            <div class="user-skills">
                <span class="user-skills-label">Навыки:</span>
                ${skills.map(skill => `<b class="skill-badge">${skill}</b>`).join("")}
            </div>

            <span class="user-status ${is_worked ? "status-active" : "status-inactive"}">
                ${is_worked ? "Не ищет работу" : "В поиске работы"}
            </span>
        `;

        container.append(box);
    });
};

renderUsers(JSON.parse(users))