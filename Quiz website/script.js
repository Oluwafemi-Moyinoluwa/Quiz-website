
        const examData = {
            WAEC: {
                subjects: ['Mathematics', 'English Language', 'Physics', 'Chemistry', 'Biology'],
                duration: 1800,
                questions: {
                    'Mathematics': [
                        {
                            q: 'If 2x + 3 = 11, what is the value of x?',
                            options: ['2', '3', '4.5', '5'],
                            correct: 2 
                        },
                        {
                            q: 'What is the square root of 144?',
                            options: ['10', '11', '12', '13'],
                            correct: 2
                        },
                        {
                            q: 'Simplify: 3(2x + 4) - 2x',
                            options: ['4x + 12', '6x + 12', '4x + 4', '8x + 12'],
                            correct: 0
                        },
                        {
                            q: 'If a triangle has angles 60° and 80°, what is the third angle?',
                            options: ['30°', '40°', '50°', '60°'],
                            correct: 1
                        },
                        {
                            q: 'What is 25% of 200?',
                            options: ['25', '40', '50', '75'],
                            correct: 2
                        }
                    ],
                    'English Language': [
                        {
                            q: 'Choose the correct word: He ____ to school every day.',
                            options: ['go', 'goes', 'going', 'gone'],
                            correct: 1
                        },
                        {
                            q: 'What is the plural of "child"?',
                            options: ['childs', 'children', 'childrens', 'child'],
                            correct: 1
                        },
                        {
                            q: 'Identify the verb in this sentence: "The cat sleeps on the mat."',
                            options: ['cat', 'sleeps', 'mat', 'the'],
                            correct: 1
                        },
                        {
                            q: 'Which is the correct spelling?',
                            options: ['recieve', 'receive', 'receve', 'receeve'],
                            correct: 1
                        },
                        {
                            q: 'Choose the antonym of "happy".',
                            options: ['joyful', 'sad', 'excited', 'pleased'],
                            correct: 1
                        }
                    ],
                    'Physics': [
                        {
                            q: 'What is the SI unit of force?',
                            options: ['Joule', 'Newton', 'Watt', 'Pascal'],
                            correct: 1
                        },
                        {
                            q: 'The speed of light in vacuum is approximately:',
                            options: ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10¹² m/s'],
                            correct: 1
                        },
                        {
                            q: 'Which of these is a vector quantity?',
                            options: ['Speed', 'Mass', 'Velocity', 'Temperature'],
                            correct: 2
                        },
                        {
                            q: 'Ohm\'s law states that V = ?',
                            options: ['I/R', 'IR', 'R/I', 'I + R'],
                            correct: 1
                        },
                        {
                            q: 'What type of energy does a moving car possess?',
                            options: ['Potential', 'Kinetic', 'Chemical', 'Nuclear'],
                            correct: 1
                        }
                    ],
                    'Chemistry': [
                        {
                            q: 'What is the chemical symbol for water?',
                            options: ['H₂O', 'CO₂', 'O₂', 'H₂'],
                            correct: 0
                        },
                        {
                            q: 'How many elements are in the periodic table?',
                            options: ['92', '104', '118', '120'],
                            correct: 2
                        },
                        {
                            q: 'What is the pH of a neutral solution?',
                            options: ['0', '7', '14', '1'],
                            correct: 1
                        },
                        {
                            q: 'Which gas is most abundant in Earth\'s atmosphere?',
                            options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
                            correct: 2
                        },
                        {
                            q: 'What is the atomic number of Carbon?',
                            options: ['4', '6', '8', '12'],
                            correct: 1
                        }
                    ],
                    'Biology': [
                        {
                            q: 'What is the powerhouse of the cell?',
                            options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'],
                            correct: 1
                        },
                        {
                            q: 'How many chambers does the human heart have?',
                            options: ['2', '3', '4', '5'],
                            correct: 2
                        },
                        {
                            q: 'What is the process by which plants make food?',
                            options: ['Respiration', 'Photosynthesis', 'Digestion', 'Transpiration'],
                            correct: 1
                        },
                        {
                            q: 'What is the basic unit of life?',
                            options: ['Atom', 'Molecule', 'Cell', 'Organ'],
                            correct: 2
                        },
                        {
                            q: 'Which blood type is known as the universal donor?',
                            options: ['A', 'B', 'AB', 'O'],
                            correct: 3
                        }
                    ]
                }
            },
            JAMB: {
                subjects: ['Mathematics', 'English Language', 'Physics', 'Chemistry'],
                duration: 2400,
                questions: {
                    'Mathematics': [
                        {
                            q: 'Evaluate: (2³ × 2²) ÷ 2⁴',
                            options: ['2', '4', '8', '16'],
                            correct: 0
                        },
                        {
                            q: 'If log₁₀x = 2, what is x?',
                            options: ['10', '20', '100', '1000'],
                            correct: 2
                        },
                        {
                            q: 'What is the sum of interior angles of a hexagon?',
                            options: ['540°', '720°', '900°', '1080°'],
                            correct: 1
                        },
                        {
                            q: 'Solve: 5x - 3 = 2x + 9',
                            options: ['2', '3', '4', '5'],
                            correct: 2
                        },
                        {
                            q: 'What is the probability of getting a head when tossing a fair coin?',
                            options: ['0.25', '0.5', '0.75', '1.0'],
                            correct: 1
                        }
                    ],
                    'English Language': [
                        {
                            q: 'Choose the correct word: Neither John nor his friends ____ present.',
                            options: ['is', 'are', 'was', 'were'],
                            correct: 3
                        },
                        {
                            q: 'Identify the figure of speech: "The classroom was a zoo."',
                            options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'],
                            correct: 1
                        },
                        {
                            q: 'What is the past participle of "write"?',
                            options: ['wrote', 'written', 'writing', 'writes'],
                            correct: 1
                        },
                        {
                            q: 'Choose the correct preposition: She is good ____ mathematics.',
                            options: ['in', 'at', 'on', 'with'],
                            correct: 1
                        },
                        {
                            q: 'What is a synonym for "benevolent"?',
                            options: ['Kind', 'Cruel', 'Angry', 'Sad'],
                            correct: 0
                        }
                    ],
                    'Physics': [
                        {
                            q: 'What is the SI unit of electric current?',
                            options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
                            correct: 1
                        },
                        {
                            q: 'The first law of thermodynamics is also known as the law of:',
                            options: ['Conservation of Energy', 'Conservation of Mass', 'Inertia', 'Gravitation'],
                            correct: 0
                        },
                        {
                            q: 'What is the acceleration due to gravity on Earth?',
                            options: ['8.9 m/s²', '9.8 m/s²', '10.8 m/s²', '11.8 m/s²'],
                            correct: 1
                        },
                        {
                            q: 'Which of these is a scalar quantity?',
                            options: ['Force', 'Velocity', 'Acceleration', 'Temperature'],
                            correct: 3
                        },
                        {
                            q: 'What is the frequency of a wave with period 0.5 seconds?',
                            options: ['0.5 Hz', '1 Hz', '2 Hz', '4 Hz'],
                            correct: 2
                        }
                    ],
                    'Chemistry': [
                        {
                            q: 'What is Avogadro\'s number?',
                            options: ['6.02 × 10²³', '6.02 × 10²²', '3.14 × 10²³', '1.60 × 10²³'],
                            correct: 0
                        },
                        {
                            q: 'Which element has the symbol Na?',
                            options: ['Nitrogen', 'Neon', 'Sodium', 'Nickel'],
                            correct: 2
                        },
                        {
                            q: 'What type of bond is formed when electrons are shared?',
                            options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
                            correct: 1
                        },
                        {
                            q: 'What is the molecular formula of glucose?',
                            options: ['C₆H₁₂O₆', 'C₁₂H₂₂O₁₁', 'CH₄', 'C₂H₅OH'],
                            correct: 0
                        },
                        {
                            q: 'Which gas turns lime water milky?',
                            options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
                            correct: 2
                        }
                    ]
                }
            }
        };

        let currentExam = '';
        let currentSubject = '';
        let currentQuestionIndex = 0;
        let selectedAnswers = {};
        let timeLeft = 0;
        let timerInterval = null;
        let questions = [];

        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
        }

        function showSubjects(exam) {
            currentExam = exam;
            const subjects = examData[exam].subjects;
            const grid = document.getElementById('subjectGrid');
            document.getElementById('examType').textContent = `${exam} - Duration: ${examData[exam].duration / 60} minutes`;
            
            grid.innerHTML = '';
            subjects.forEach(subject => {
                if (examData[exam].questions[subject]) {
                    const btn = document.createElement('button');
                    btn.className = 'subject-btn';
                    btn.textContent = subject;
                    btn.onclick = () => startQuiz(subject);
                    grid.appendChild(btn);
                }
            });
            
            showPage('subjectPage');
        }

        function startQuiz(subject) {
            currentSubject = subject;
            questions = examData[currentExam].questions[subject];
            currentQuestionIndex = 0;
            selectedAnswers = {};
            timeLeft = examData[currentExam].duration;
            
            document.getElementById('totalQ').textContent = questions.length;
            
            showPage('quizPage');
            displayQuestion();
            startTimer();
        }

        function startTimer() {
            if (timerInterval) clearInterval(timerInterval);
            
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimer();
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    submitQuiz();
                }
            }, 1000);
        }

        function updateTimer() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            document.getElementById('timer').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }

        function displayQuestion() {
            const question = questions[currentQuestionIndex];
            document.getElementById('currentQ').textContent = currentQuestionIndex + 1;
            document.getElementById('questionNumber').textContent = `Question ${currentQuestionIndex + 1}`;
            document.getElementById('questionText').textContent = question.q;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                if (selectedAnswers[currentQuestionIndex] === index) {
                    optionDiv.classList.add('selected');
                }
                optionDiv.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
                optionDiv.onclick = () => selectAnswer(index);
                optionsContainer.appendChild(optionDiv);
            });
            
            updateNavButtons();
            updateProgress();
        }

        function selectAnswer(index) {
            selectedAnswers[currentQuestionIndex] = index;
            displayQuestion();
        }

        function updateProgress() {
            const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function updateNavButtons() {
            document.getElementById('prevBtn').style.display = currentQuestionIndex === 0 ? 'none' : 'block';
            document.getElementById('nextBtn').style.display = currentQuestionIndex === questions.length - 1 ? 'none' : 'block';
            document.getElementById('submitBtn').style.display = currentQuestionIndex === questions.length - 1 ? 'block' : 'none';
        }

        function prevQuestion() {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                displayQuestion();
            }
        }

        function nextQuestion() {
            if (currentQuestionIndex < questions.length - 1) {
                currentQuestionIndex++;
                displayQuestion();
            }
        }

        function submitQuiz() {
            if (timerInterval) clearInterval(timerInterval);
            
            let correctCount = 0;
            const resultsHTML = [];
            
            questions.forEach((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.correct;
                if (isCorrect) correctCount++;
                
                resultsHTML.push(`
                    <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                        <strong>Question ${index + 1}:</strong> ${question.q}<br>
                        <span style="color: ${isCorrect ? '#43e97b' : '#f5576c'}">
                            Your answer: ${userAnswer !== undefined ? question.options[userAnswer] : 'Not answered'}
                        </span><br>
                        ${!isCorrect ? `<span style="color: #43e97b">Correct answer: ${question.options[question.correct]}</span>` : ''}
                    </div>
                `);
            });
            
            const percentage = Math.round((correctCount / questions.length) * 100);
            document.getElementById('scoreCircle').textContent = percentage + '%';
            document.getElementById('scoreText').textContent = `${correctCount} out of ${questions.length} correct`;
            document.getElementById('resultsDetails').innerHTML = resultsHTML.join('');
            
            showPage('resultsPage');
        }

        function retakeQuiz() {
            startQuiz(currentSubject);
        }
   