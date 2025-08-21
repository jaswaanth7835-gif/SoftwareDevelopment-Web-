window.onload = function () {
    let button = document.querySelector(".button");
    let inputs = document.querySelectorAll(".InputField");
    let card = document.querySelector(".Card");

    inputs.forEach(input => {
        input.addEventListener("focus", function () {
            this.style.border = "2px solid aqua";
            if (this.placeholder === "Name") {
                this.title = "Enter your full name (only letters).";
            } else if (this.placeholder === "Email") {
                this.title = "Enter a valid email (example@mail.com).";
            } else if (this.placeholder === "Password") {
                this.title = "Password should be at least 6 characters.";
            }
        });

        input.addEventListener("blur", function () {
            this.style.border = "2px solid #ccc";
            this.title = "";
        });
    });

    card.addEventListener("dblclick", function () {
        if (card.classList.contains("favourite")) {
            card.classList.remove("favourite");
            card.style.boxShadow = "0 4px 15px aqua";
            alert("💔 Removed from favourites!");
        } else {
            card.classList.add("favourite");
            card.style.boxShadow = "0 4px 20px gold";
            alert("⭐ Added to favourites!");
        }
    });

    button.addEventListener("click", function () {
        let name = document.querySelector("input[placeholder='Name']").value.trim();
        let email = document.querySelector("input[placeholder='Email']").value.trim();
        let password = document.querySelector("input[placeholder='Password']").value.trim();

        if (!/^[A-Za-z\s]+$/.test(name)) {
            alert("❌ Name must only contain letters.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("❌ Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            alert("❌ Password must be at least 6 characters long.");
            return;
        }

        alert("✅ Details Submitted:\n\nName: " + name + "\nEmail: " + email);

        document.querySelector("input[placeholder='Name']").value = "";
        document.querySelector("input[placeholder='Email']").value = "";
        document.querySelector("input[placeholder='Password']").value = "";
    });
};
