window.onload = function() {
    const form = document.getElementById("form");
    const user = document.getElementById("user");
    const parola = document.getElementById("parola");
    const eroare = document.getElementById("eroare");
    const logout = document.getElementById("logout");
    
    const registerForm = document.getElementById("registerForm");
    const registerUser = document.getElementById("registerUser");
    const registerParola = document.getElementById("registerParola");
    const registerError = document.getElementById("registerError");
    const showRegisterBtn = document.getElementById("showRegister");
    const showLoginBtn = document.getElementById("showLogin");

    function eLogat() {
        let e = localStorage.getItem("currentUser");
        if (e) {
            form.style.display = "none";
            if (registerForm) registerForm.style.display = "none";
            logout.style.display = "block";
            eroare.style.display = "none";
            content = document.getElementById("content");
            content.style.filter = "none";
        } else {
            form.style.display = "block";
            logout.style.display = "none";
            eroare.style.display = "block";
            content = document.getElementById("content");
            content.style.filter = "blur(5px)";
        }
    }
    
    eLogat();

    function getRegisteredUsers() {
        const users = localStorage.getItem("registeredUsers");
        return users ? JSON.parse(users) : [];
    }

    function saveUsers(users) {
        localStorage.setItem("registeredUsers", JSON.stringify(users));
    }

    function registerNewUser(username, password) {
        const users = getRegisteredUsers();
        
        const existingUser = users.find(u => u.name === username);
        if (existingUser) {
            return { success: false, message: "Utilizatorul deja există!" };
        }

        users.push({ name: username, parola: password });
        saveUsers(users);
        return { success: true, message: "Utilizator înregistrat cu succes!" };
    }

    function verificareUser(user, parola) {
        const users = getRegisteredUsers();
        
        if (users.length === 0) {
            let defaultUsers = [
                { name: "User1", parola: "Parola1!" },
                { name: "User2", parola: "Parola2!" },
                { name: "User3", parola: "Parola3!" }
            ];
            saveUsers(defaultUsers);
        }

        const allUsers = getRegisteredUsers();
        for (let utilizator of allUsers) {
            if (utilizator.name === user && utilizator.parola === parola) {
                return true;
            }
        }
        return false;
    }

    form.onsubmit = function(event) {
        event.preventDefault();
        let username = user.value;
        let password = parola.value;
        
        if (verificareUser(username, password)) {
            localStorage.setItem("currentUser", username);
            eLogat();
        } else {
            eroare.textContent = "Date de logare sunt invalide";
        }
    };

    if (registerForm) {
        registerForm.onsubmit = function(event) {
            event.preventDefault();
            let username = registerUser.value;
            let password = registerParola.value;
            
            if (username.length < 3) {
                registerError.textContent = "Username-ul trebuie să aibă cel puțin 3 caractere";
                return;
            }
            
            if (password.length < 6) {
                registerError.textContent = "Parola trebuie să aibă cel puțin 6 caractere";
                return;
            }

            const result = registerNewUser(username, password);
            if (result.success) {
                registerError.style.color = "green";
                registerError.textContent = result.message;
                setTimeout(() => {
                    registerForm.style.display = "none";
                    form.style.display = "block";
                    registerUser.value = "";
                    registerParola.value = "";
                    registerError.textContent = "";
                    registerError.style.color = "red";
                }, 2000);
            } else {
                registerError.style.color = "red";
                registerError.textContent = result.message;
            }
        };
    }

    if (showRegisterBtn) {
        showRegisterBtn.onclick = function() {
            form.style.display = "none";
            registerForm.style.display = "block";
            eroare.textContent = "";
        };
    }

    if (showLoginBtn) {
        showLoginBtn.onclick = function() {
            registerForm.style.display = "none";
            form.style.display = "block";
            registerError.textContent = "";
        };
    }

    logout.onclick = function() {
        localStorage.removeItem("currentUser");
        eLogat();
    };

    function deleteUserAccount(username) {
        const users = getRegisteredUsers();
        const filteredUsers = users.filter(u => u.name !== username);
        saveUsers(filteredUsers);
    }

    function changePassword(username, newPassword) {
        const users = getRegisteredUsers();
        const user = users.find(u => u.name === username);
        if (user) {
            user.parola = newPassword;
            saveUsers(users);
            return true;
        }
        return false;
    }

    function getAllUsers() {
        return getRegisteredUsers();
    }

    window.userManagement = {
        deleteUser: deleteUserAccount,
        changePassword: changePassword,
        getAllUsers: getAllUsers
    };

    let x = document.getElementById("inceput");
    if (x) x.style.color = "red";

    var el = document.getElementById("galerie");
    if (el) {
        el.style.backgroundColor = "red";
        el.style.border = "3px solid white";
    }

    var imagini = document.getElementsByClassName("pozaE");
    for (var i = 0; i < imagini.length; i++) {
        imagini[i].addEventListener("click", function() {
            alert("Acestea sunt cele mai emblematice cladiri din fiecare oras.");
        });
    }

    var popup_buton_pp = document.getElementById("buton_pp");
    if (popup_buton_pp) {
        popup_buton_pp.onclick = function() {
            alert("1994");
        };
    }

    let loginTimeouts = [];

    document.body.onkeydown = function(event) {
        let e = localStorage.getItem("currentUser");
        if (!e) {
            loginTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
            loginTimeouts = [];
            
            let timeoutId = setTimeout(function() {
                if (!localStorage.getItem("currentUser")) {
                    alert("Trebuie sa va conectati mai intai!");
                }
            }, 5000); 
            
            loginTimeouts.push(timeoutId);
            return;
        }

        switch (event.key) {
            case "r":
                document.body.style.backgroundColor = "red";
                break;
            case "a":
                document.body.style.backgroundColor = "aqua";
                break;
            case "g":
                document.body.style.backgroundColor = "green";
                break;
            case "o":
                document.body.style.backgroundColor = "orange";
                break;
            default:
                alert("Apasa una dintre tastele: a, g, r, o, pentru a schimba culoarea fundalului.");
        }
    };

    function clearLoginTimeouts() {
        loginTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
        loginTimeouts = [];
    }
};