console.log('script.js is running');

document.addEventListener('DOMContentLoaded', () => {

    // Set up the Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        // Loop over the entries
        entries.forEach(entry => {
            // If the element is visible
            if (entry.isIntersecting) {
                // Add the 'show' class to trigger the animation
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    // Get all elements with the 'hidden' class
    const hiddenElements = document.querySelectorAll('.hidden');
    
    // Tell the observer to watch each 'hidden' element
    hiddenElements.forEach((el) => observer.observe(el));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.length > 1 && document.querySelector(targetId)) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            // Check if it's a link to another page
            if (targetId.startsWith("1.html")) {
                return;
            }
            if (targetId.length > 1 && document.querySelector(targetId)) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Chatbot functionality
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    if (chatBox && userInput && sendBtn) {
        const botResponses = {
            "hello": "Hi there! How can I assist you with ARGO data?",
            "what is argo": "ARGO is a global array of 3,800 free-drifting profiling floats that measures the temperature and salinity of the upper 2000m of the ocean.",
            "temperature": "The latest average sea surface temperature is 17.5°C. Would you like to see a chart?",
            "salinity": "The average salinity is currently 35 PSU. I can show you a map of salinity variations.",
            "default": "I'm sorry, I don't have information on that right now. You can ask me about ARGO, temperature, or salinity."
        };

        const sendMessage = () => {
            const userText = userInput.value.trim();
            if (userText === "") return;

            // Add user message to chatbox
            const userMessage = document.createElement('div');
            userMessage.classList.add('message', 'user-message');
            userMessage.innerHTML = `<p>${userText}</p>`;
            chatBox.appendChild(userMessage);

            userInput.value = "";
            chatBox.scrollTop = chatBox.scrollHeight;

            // Bot response
            setTimeout(() => {
                const botMessage = document.createElement('div');
                botMessage.classList.add('message', 'bot-message');
                const lowerCaseUserText = userText.toLowerCase();
                let botReply = botResponses.default;

                for (const key in botResponses) {
                    if (lowerCaseUserText.includes(key)) {
                        botReply = botResponses[key];
                        break;
                    }
                }

                botMessage.innerHTML = `<p>${botReply}</p>`;
                chatBox.appendChild(botMessage);
                chatBox.scrollTop = chatBox.scrollHeight;
            }, 1000);
        };

        sendBtn.addEventListener('click', sendMessage);
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Modal Functionality
    const loginModal = document.getElementById("login-modal");
    const forgotPasswordModal = document.getElementById("forgot-password-modal");
    const signUpModal = document.getElementById("signup-modal");

    const loginBtn = document.querySelector("a.btn-secondary[href='#']");
    const logoutBtn = document.querySelector("a.btn-secondary[href='#logout']");

    const closeButtons = document.querySelectorAll(".close-button");

    const forgotPasswordLink = document.querySelector(".extra-links a[href='#']");
    const signUpLink = document.querySelector(".extra-links a[href='#']:last-child");

    if(loginBtn) {
        loginBtn.onclick = function() {
            if(loginModal) loginModal.style.display = "block";
        }
    }

    if(logoutBtn) {
        logoutBtn.onclick = function(e) {
            e.preventDefault();
            localStorage.removeItem("access_token");
            localStorage.removeItem("token_type");
            window.location.href = "1.html";
        }
    }

    if(forgotPasswordLink) {
        forgotPasswordLink.onclick = function(e) {
            e.preventDefault();
            if(loginModal) loginModal.style.display = "none";
            if(forgotPasswordModal) forgotPasswordModal.style.display = "block";
        }
    }

    if(signUpLink) {
        signUpLink.onclick = function(e) {
            e.preventDefault();
            if(loginModal) loginModal.style.display = "none";
            if(signUpModal) signUpModal.style.display = "block";
        }
    }

    closeButtons.forEach(btn => {
        btn.onclick = function() {
            if(loginModal) loginModal.style.display = "none";
            if(forgotPasswordModal) forgotPasswordModal.style.display = "none";
            if(signUpModal) signUpModal.style.display = "none";
        }
    });

    window.onclick = function(event) {
        if (event.target == loginModal) {
            loginModal.style.display = "none";
        }
        if (event.target == forgotPasswordModal) {
            forgotPasswordModal.style.display = "none";
        }
        if (event.target == signUpModal) {
            signUpModal.style.display = "none";
        }
    }

    const loginForm = document.querySelector("#login-modal form");
    if(loginForm) {
        loginForm.addEventListener("submit", async function(e){
            e.preventDefault();
            const username = loginForm.querySelector("input[type='text']").value;
            const password = loginForm.querySelector("input[type='password']").value;

            const formData = new URLSearchParams();
            formData.append("username", username);
            formData.append("password", password);

            try {
                const response = await fetch("http://localhost:8000/auth/token", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: formData.toString(),
                });

                if (response.ok) {
                    const data = await response.json();
                    localStorage.setItem("access_token", data.access_token);
                    localStorage.setItem("token_type", data.token_type);
                    window.location.href = "dashboard.html";
                } else {
                    const errorData = await response.json();
                    alert(errorData.detail || "Login failed");
                }
            } catch (error) {
                console.error("Error during login:", error);
                alert("An error occurred during login.");
            }
        });
    }

    const signUpForm = document.querySelector("#signup-modal form");
    if(signUpForm) {
        signUpForm.addEventListener("submit", async function(e){
            e.preventDefault();
            const username = signUpForm.querySelector("input[type='text']").value;
            const email = signUpForm.querySelector("input[type='email']").value;
            const password = signUpForm.querySelector("input[type='password']").value;

            try {
                const response = await fetch("http://localhost:8000/auth/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username, email, password }),
                });

                if (response.ok) {
                    alert("Registration successful! Please log in.");
                    if(signUpModal) signUpModal.style.display = "none";
                    if(loginModal) loginModal.style.display = "block";
                } else {
                    const errorData = await response.json();
                    alert(errorData.detail || "Registration failed");
                }
            } catch (error) {
                console.error("Error during registration:", error);
                alert("An error occurred during registration.");
            }
        });
    }
});