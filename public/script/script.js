document.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("menu");
    const signoutBtn = document.getElementById("signout-btn");

    // בדיקה אם אנחנו במצב נייד בזמן טעינת הדף
    if (window.innerWidth <= 768) {
        let logoutItem = document.getElementById("logout-item");

        // אם אין עדיין כפתור התנתקות, נוסיף אותו
        if (!logoutItem) {
            logoutItem = document.createElement("li");
            logoutItem.id = "logout-item";
            logoutItem.innerHTML = '<a href="/logout">התנתק</a>';
            menu.appendChild(logoutItem);
        }

        signoutBtn.style.display = "none";
    }

    // כאשר משנים את גודל המסך
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            const logoutItem = document.getElementById("logout-item");
            if (logoutItem) {
                logoutItem.remove();
            }
            menu.classList.remove("show");
            signoutBtn.style.display = "flex";
        }

        if (window.innerWidth <= 768) {
            let logoutItem = document.getElementById("logout-item");

            // אם אין עדיין כפתור התנתקות, נוסיף אותו
            if (!logoutItem) {
                logoutItem = document.createElement("li");
                logoutItem.id = "logout-item";
                logoutItem.innerHTML = '<a href="/logout">התנתק</a>';
                menu.appendChild(logoutItem);
            }
            signoutBtn.style.display = "none";

        }
    });
});
