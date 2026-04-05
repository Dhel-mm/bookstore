// OLD CODE:
//     if (email === "IT221@gmail.com" && pass === "webdesign123") {
//         alert("Login successful!");
//         window.location.href = "homepage.html"; // redirect to BooksHeaven webpage
//     } else {
//         alert("Incorrect email or password!");
//     }
// });
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    // Checks if email ends with @gmail.com and password is not just blank spaces
    if (email.toLowerCase().endsWith("@gmail.com") && pass.trim() !== "") {
        alert("Login successful!");
        window.location.href = "homepage.html"; 
    } else if (!email.toLowerCase().endsWith("@gmail.com")) {
        alert("Please use a valid @gmail.com address.");
    } else {
        alert("Password cannot be empty!");
    }
});