
document.addEventListener("DOMContentLoaded", function () {
    function validateField(input, regex, errorMessage) {
        if (!regex.test(input.value)) {
            input.setCustomValidity(errorMessage); // הגדרת הודעת שגיאה מותאמת
        } else {
            input.setCustomValidity(""); // איפוס השגיאה אם הקלט תקין
        }
    }

    document.getElementById("fName").addEventListener("input", function () {
        validateField(this, /^[א-תa-zA-Z]+$/, "יש להזין רק אותיות בעברית או באנגלית");
    });

    document.getElementById("lName").addEventListener("input", function () {
        validateField(this, /^[א-תa-zA-Z]+$/, "יש להזין רק אותיות בעברית או באנגלית");
    });

    document.getElementById("phoneNumber").addEventListener("input", function () {
        validateField(this, /^\d{10}$/, "מספר טלפון חייב להכיל בדיוק 10 ספרות");
    });

    // כשהמשתמש מנסה לשלוח את הטופס
    document.querySelector("form").addEventListener("submit", function (event) {
        let inputs = document.querySelectorAll("input[required]");
        inputs.forEach(input => input.reportValidity()); // מציג את הודעות השגיאה של הדפדפן
    });
});


// טופס הרשמה\התחברות
document.addEventListener("DOMContentLoaded", function () {
    let toggleLink = document.getElementById("toggleRegister");
    let submitButton = document.getElementById("submitBtn");
    let extraFields = document.getElementById("extraFields");
    let formTitle = document.getElementById("formTitle");
    let form = document.getElementById("mainForm");

    let isRegisterMode = false; // האם במצב הרשמה

    toggleLink.addEventListener("click", function (event) {
        event.preventDefault(); // מונע מעבר לעמוד חדש

        if (!isRegisterMode) {
            // מעבר לטופס הרשמה
            extraFields.style.display = "block";
            formTitle.innerText = "הרשמה";
            submitButton.innerText = "הירשם";
            form.action = "/save-user";
            toggleLink.innerHTML = 'כבר רשום? <a href="#">התחבר עכשיו!</a>';
            isRegisterMode = true;
            document.getElementById('fName').setAttribute('required', 'required');
            document.getElementById('lName').setAttribute('required', 'required');
            document.getElementById('email').setAttribute('required', 'required');
            document.getElementById('birthday').setAttribute('required', 'required');
            document.getElementById('phoneNumber').setAttribute('required', 'required');
        } else {
            // חזרה לטופס התחברות
            extraFields.style.display = "none";
            formTitle.innerText = "התחברות";
            submitButton.innerText = "התחבר";
            form.action = "/login";
            toggleLink.innerHTML = 'עדיין לא רשום? <a href="#">הירשם עכשיו!</a>';
            isRegisterMode = false;
            document.getElementById('fName').removeAttribute('required');
            document.getElementById('lName').removeAttribute('required');
            document.getElementById('email').removeAttribute('required');
            document.getElementById('birthday').removeAttribute('required');
            document.getElementById('phoneNumber').removeAttribute('required');
        }
    });
});


