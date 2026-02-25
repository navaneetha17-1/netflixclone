function register()
{
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;

    if(email === "" || password === "")
    {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Registration Successful");

    window.location.href = "login.html";
}


function login()
{
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    if(email === storedEmail && password === storedPassword)
    {
        alert("Login Successful");

        window.location.href = "index.html";
    }
    else
    {
        alert("Invalid credentials");
    }
}