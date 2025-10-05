
        // Quiz questions and answers
        const quizData = [
            {
                question: "What does 'var' keyword do in JavaScript?",
                options: ["Declares a variable", "Creates a function", "Defines a constant", "Imports a module"],
                correct: 0
            },
            {
                question: "Which of these is NOT a JavaScript data type?",
                options: ["String", "Boolean", "Integer", "Undefined"],
                correct: 2
            },
            {
                question: "How do you write a comment in JavaScript?",
                options: ["<!-- comment -->", "# comment", "// comment", "/* comment"],
                correct: 2
            },
            {
                question: "What will 'typeof null' return?",
                options: ["null", "undefined", "object", "boolean"],
                correct: 2
            },
            {
                question: "Which method adds an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correct: 0
            },
            {
                question: "What does '===' operator do?",
                options: ["Assignment", "Comparison without type checking", "Strict equality comparison", "Not equal"],
                correct: 2
            },
            {
                question: "How do you declare a function in JavaScript?",
                options: ["function myFunc() {}", "def myFunc() {}", "func myFunc() {}", "function: myFunc() {}"],
                correct: 0
            },
            {
                question: "What will 'console.log(2 + '2')' output?",
                options: ["4", "22", "Error", "NaN"],
                correct: 1
            },
            {
                question: "Which loop is guaranteed to execute at least once?",
                options: ["for loop", "while loop", "do-while loop", "forEach loop"],
                correct: 2
            },
            {
                question: "What does 'NaN' stand for?",
                options: ["Not a Number", "Null and Null", "New Array Node", "Not an Object"],
                correct: 0
            },
            {
                question: "How do you access the first element of an array called 'arr'?",
                options: ["arr[1]", "arr[0]", "arr.first()", "arr.get(0)"],
                correct: 1
            },
            {
                question: "What will 'Boolean(\"\")' return?",
                options: ["true", "false", "undefined", "null"],
                correct: 1
            },
            {
                question: "Which method converts a string to lowercase?",
                options: ["toLowerCase()", "toLower()", "lower()", "downCase()"],
                correct: 0
            },
            {
                question: "What does the 'return' statement do in a function?",
                options: ["Stops the function and returns a value", "Restarts the function", "Continues to next line", "Throws an error"],
                correct: 0
            },
            {
                question: "How do you check if a variable 'x' is undefined?",
                options: ["x == null", "x === undefined", "typeof x === 'undefined'", "Both B and C"],
                correct: 3
            }
        ];

        // Quiz state
        let currentQuestion = 0;
        let score = 0;
        let selectedAnswer = null;
        let userName = '';

        // DOM elements
        const welcomePage = document.getElementById('welcomePage');
        const loginPage = document.getElementById('loginPage');
        const signupPage = document.getElementById('signupPage');
        const quizPage = document.getElementById('quizPage');
        const resultsPage = document.getElementById('resultsPage');
        const failurePage = document.getElementById('failurePage');
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const welcomeMessage = document.getElementById('welcomeMessage');
        const questionCounter = document.getElementById('questionCounter');
        const progress = document.getElementById('progress');
        const questionElement = document.getElementById('question');
        const optionsElement = document.getElementById('options');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        const finalScore = document.getElementById('finalScore');
        const resultMessage = document.getElementById('resultMessage');
        const restartBtn = document.getElementById('restartBtn');
        const resultsTitle = document.getElementById('resultsTitle');

        // Event listeners
        document.getElementById('showLoginBtn').addEventListener('click', showLogin);
        document.getElementById('showSignupBtn').addEventListener('click', showSignup);
        document.getElementById('backToWelcomeFromLogin').addEventListener('click', showWelcome);
        document.getElementById('backToWelcomeFromSignup').addEventListener('click', showWelcome);
        loginForm.addEventListener('submit', handleLogin);
        signupForm.addEventListener('submit', handleSignup);
        nextBtn.addEventListener('click', nextQuestion);
        submitBtn.addEventListener('click', showResults);
        restartBtn.addEventListener('click', restartQuiz);
        document.getElementById('tryAgainBtn').addEventListener('click', restartQuiz);
        document.getElementById('backToHomeBtn').addEventListener('click', showWelcome);

        function showWelcome() {
            hideAllPages();
            welcomePage.style.display = 'block';
        }

        function showLogin() {
            hideAllPages();
            loginPage.style.display = 'block';
        }

        function showSignup() {
            hideAllPages();
            signupPage.style.display = 'block';
        }

        function hideAllPages() {
            welcomePage.style.display = 'none';
            loginPage.style.display = 'none';
            signupPage.style.display = 'none';
            quizPage.style.display = 'none';
            resultsPage.style.display = 'none';
            failurePage.style.display = 'none';
        }

        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            userName = email.split('@')[0]; 
            startQuiz();
        }

        function handleSignup(e) {
            e.preventDefault();
            userName = document.getElementById('signupName').value;
            startQuiz();
        }

        function startQuiz() {
            welcomeMessage.textContent = `Welcome, ${userName}!`;
            hideAllPages();
            quizPage.style.display = 'block';
            loadQuestion();
        }

        function loadQuestion() {
            const question = quizData[currentQuestion];
            questionElement.textContent = question.question;
            questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            
            // Update progress bar
            const progressPercent = ((currentQuestion + 1) / quizData.length) * 100;
            progress.style.width = progressPercent + '%';
            
            // Clear previous options
            optionsElement.innerHTML = '';
            selectedAnswer = null;
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'none';
            
            // Create option buttons
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option';
                optionElement.textContent = option;
                optionElement.addEventListener('click', () => selectAnswer(index, optionElement));
                optionsElement.appendChild(optionElement);
            });
        }

        function selectAnswer(answerIndex, optionElement) {
            // Remove previous selection
            document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
            
            // Mark current selection
            optionElement.classList.add('selected');
            selectedAnswer = answerIndex;
            
            // Show appropriate button
            if (currentQuestion === quizData.length - 1) {
                submitBtn.style.display = 'inline-block';
            } else {
                nextBtn.style.display = 'inline-block';
            }
        }

        function nextQuestion() {
            if (selectedAnswer === null) return;
            
            // Check if answer is correct
            if (selectedAnswer === quizData[currentQuestion].correct) {
                score++;
            }
            
            currentQuestion++;
            loadQuestion();
        }

        function showResults() {
            if (selectedAnswer === null) return;
            
            // Check last answer
            if (selectedAnswer === quizData[currentQuestion].correct) {
                score++;
            }
            
            // Calculate percentage
            const percentage = Math.round((score / quizData.length) * 100);
            
            hideAllPages();
            
            // Show failure page for scores below 40%
            if (percentage < 40) {
                failurePage.style.display = 'block';
                return;
            }
            
            // Show results page for scores 40% and above
            resultsPage.style.display = 'block';
            finalScore.textContent = `${score}/${quizData.length} (${percentage}%)`;
            
            // Set result message and title
            let message = '';
            let title = '';
            
            if (percentage >= 90) {
                title = '🏆 Outstanding!';
                message = `Excellent work, ${userName}! You're a JavaScript expert! 🌟🎉`;
            } else if (percentage >= 70) {
                title = '🎉 Great Job!';
                message = `Great job, ${userName}! You have a solid understanding of JavaScript! 👏`;
            } else if (percentage >= 50) {
                title = '👍 Good Work!';
                message = `Good effort, ${userName}! Keep practicing to improve your JavaScript skills! 📚`;
            } else {
                title = '📚 Keep Learning!';
                message = `You're on the right track, ${userName}! A bit more practice will help! 💪`;
            }
            
            resultsTitle.textContent = title;
            resultMessage.textContent = message;
        }

        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            selectedAnswer = null;
            
            hideAllPages();
            welcomePage.style.display = 'block';
            
            // Reset forms
            document.getElementById('loginEmail').value = '';
            document.getElementById('loginPassword').value = '';
            document.getElementById('signupName').value = '';
            document.getElementById('signupEmail').value = '';
            document.getElementById('signupPassword').value = '';
        }
    
        