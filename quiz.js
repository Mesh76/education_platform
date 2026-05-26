const Quiz = {
  subject: '',
  questions: [],
  currentIndex: 0,
  score: 0,
  answers: [],
  correctAnswers: [],
  wrongAnswers: [],
  timer: null,
  timeLeft: 30,
  totalTime: 30,
  isAnswered: false,
  startTime: null,

  init(subject) {
    this.subject = subject;
    this.questions = this.getQuestions(subject);
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
    this.correctAnswers = [];
    this.wrongAnswers = [];
    this.isAnswered = false;
    this.startTime = Date.now();

    this.render();
    this.startTimer();
  },

  getQuestions(subject) {
    let questions = [];
    switch (subject) {
      case 'math': questions = PLATFORM_DATA.mathQuiz; break;
      case 'arabic': questions = PLATFORM_DATA.arabicQuiz; break;
      case 'english': questions = PLATFORM_DATA.englishQuiz; break;
      case 'science': questions = PLATFORM_DATA.scienceQuiz; break;
      default: questions = PLATFORM_DATA.mathQuiz;
    }
    return shuffleArray(questions).slice(0, 10);
  },

  render() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    const q = this.questions[this.currentIndex];
    const total = this.questions.length;
    const progress = ((this.currentIndex) / total) * 100;

    container.innerHTML = `
      <div class="quiz-header">
        <div class="quiz-meta">
          <span class="quiz-counter">
            <i class="fa-solid fa-list-check"></i>
            السؤال ${this.currentIndex + 1} من ${total}
          </span>
          <div class="quiz-score-display">
            <i class="fa-solid fa-star"></i>
            النقاط: ${this.score}
          </div>
          <div class="quiz-timer" id="quiz-timer">
            <i class="fa-solid fa-clock"></i>
            <span id="timer-count">${this.timeLeft}</span>
          </div>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
      </div>

      <div class="question-card animate-fadeInUp">
        <div class="question-number">السؤال ${this.currentIndex + 1}</div>
        <div class="question-text">${q.question}</div>
        <div class="options-grid" id="options-grid">
          ${q.options.map((opt, i) => `
            <button class="option-btn" onclick="Quiz.selectAnswer(${i})" data-index="${i}">
              <span class="option-letter">${this.getOptionLetter(i)}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div id="answer-feedback" class="hidden">
        <div class="alert" id="feedback-alert">
          <i class="fa-solid fa-circle-info"></i>
          <span id="feedback-text"></span>
        </div>
        <button class="btn btn-primary" onclick="Quiz.nextQuestion()" id="next-btn">
          ${this.currentIndex + 1 < total ? 'السؤال التالي <i class="fa-solid fa-arrow-left"></i>' : 'عرض النتيجة <i class="fa-solid fa-flag-checkered"></i>'}
        </button>
      </div>
    `;

    setTimeout(() => {
      const fill = container.querySelector('.progress-fill');
      if (fill) fill.style.width = `${progress}%`;
    }, 100);
  },

  getOptionLetter(index) {
    const letters = ['أ', 'ب', 'ج', 'د'];
    return letters[index] || index + 1;
  },

  selectAnswer(selectedIndex) {
    if (this.isAnswered) return;
    this.isAnswered = true;

    clearInterval(this.timer);

    const q = this.questions[this.currentIndex];
    const isCorrect = selectedIndex === q.correct;
    const optionBtns = document.querySelectorAll('.option-btn');

    optionBtns.forEach(btn => btn.disabled = true);

    optionBtns.forEach((btn, i) => {
      if (i === q.correct) {
        btn.classList.add('correct');
      } else if (i === selectedIndex && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    if (isCorrect) {
      this.score += 10;
      this.correctAnswers.push({ question: q.question, topic: q.topic });
      playSound('correct');
    } else {
      this.wrongAnswers.push({
        question: q.question,
        topic: q.topic,
        selectedAnswer: q.options[selectedIndex],
        correctAnswer: q.options[q.correct],
        explanation: q.explanation
      });
      playSound('wrong');
    }

    this.answers.push({
      questionId: q.id,
      selected: selectedIndex,
      correct: q.correct,
      isCorrect
    });

    const feedbackDiv = document.getElementById('answer-feedback');
    const feedbackAlert = document.getElementById('feedback-alert');
    const feedbackText = document.getElementById('feedback-text');

    if (feedbackDiv && feedbackAlert && feedbackText) {
      feedbackDiv.classList.remove('hidden');
      if (isCorrect) {
        feedbackAlert.className = 'alert alert-success';
        feedbackAlert.querySelector('i').className = 'fa-solid fa-circle-check';
        feedbackText.textContent = 'إجابة صحيحة! ' + (q.explanation || '');
      } else {
        feedbackAlert.className = 'alert alert-danger';
        feedbackAlert.querySelector('i').className = 'fa-solid fa-circle-xmark';
        feedbackText.textContent = `إجابة خاطئة. ${q.explanation || ''}`;
      }
    }

    const scoreDisplay = document.querySelector('.quiz-score-display');
    if (scoreDisplay) {
      scoreDisplay.innerHTML = `<i class="fa-solid fa-star"></i> النقاط: ${this.score}`;
    }
  },

  nextQuestion() {
    this.currentIndex++;
    this.isAnswered = false;
    this.timeLeft = this.totalTime;

    if (this.currentIndex >= this.questions.length) {
      this.finish();
    } else {
      this.render();
      this.startTimer();
    }
  },

  startTimer() {
    this.timeLeft = this.totalTime;
    clearInterval(this.timer);

    this.timer = setInterval(() => {
      this.timeLeft--;
      const timerEl = document.getElementById('timer-count');
      const timerContainer = document.getElementById('quiz-timer');

      if (timerEl) timerEl.textContent = this.timeLeft;

      if (this.timeLeft <= 10 && timerContainer) {
        timerContainer.classList.add('danger');
      }

      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        if (!this.isAnswered) {
          this.timeOut();
        }
      }
    }, 1000);
  },

  timeOut() {
    this.isAnswered = true;
    const q = this.questions[this.currentIndex];
    const optionBtns = document.querySelectorAll('.option-btn');

    optionBtns.forEach(btn => btn.disabled = true);
    optionBtns.forEach((btn, i) => {
      if (i === q.correct) btn.classList.add('correct');
    });

    this.wrongAnswers.push({
      question: q.question,
      topic: q.topic,
      selectedAnswer: 'لم يتم الإجابة',
      correctAnswer: q.options[q.correct],
      explanation: q.explanation
    });

    this.answers.push({
      questionId: q.id,
      selected: -1,
      correct: q.correct,
      isCorrect: false
    });

    const feedbackDiv = document.getElementById('answer-feedback');
    const feedbackAlert = document.getElementById('feedback-alert');
    const feedbackText = document.getElementById('feedback-text');

    if (feedbackDiv && feedbackAlert && feedbackText) {
      feedbackDiv.classList.remove('hidden');
      feedbackAlert.className = 'alert alert-warning';
      feedbackAlert.querySelector('i').className = 'fa-solid fa-clock';
      feedbackText.textContent = `انتهى الوقت! الإجابة الصحيحة: ${q.options[q.correct]}`;
    }

    showToast('انتهى وقت السؤال!', 'warning');
  },

  finish() {
    clearInterval(this.timer);

    const total = this.questions.length;
    const correct = this.correctAnswers.length;
    const wrong = this.wrongAnswers.length;
    const percentage = Math.round((correct / total) * 100);
    const timeTaken = Math.round((Date.now() - this.startTime) / 1000);

    const result = {
      subject: this.subject,
      total,
      correct,
      wrong,
      percentage,
      score: this.score,
      timeTaken,
      correctAnswers: this.correctAnswers,
      wrongAnswers: this.wrongAnswers,
      date: new Date().toISOString()
    };

    Storage.saveQuizResult(this.subject, result);

    const resultPage = `${this.subject}-result.html`;
    window.location.href = resultPage;
  }
};

const ResultPage = {
  init(subject) {
    const result = Storage.getLatestQuizResult(subject);
    if (!result) {
      window.location.href = `${subject}-quiz.html`;
      return;
    }

    this.render(result, subject);
  },

  render(result, subject) {
    const container = document.getElementById('result-container');
    if (!container) return;

    const grade = getGrade(result.percentage);
    const circleClass = result.percentage >= 90 ? 'excellent' :
      result.percentage >= 75 ? 'good' :
        result.percentage >= 60 ? 'average' : 'poor';

    const subjectNames = {
      math: 'الرياضيات',
      arabic: 'اللغة العربية',
      english: 'اللغة الإنجليزية',
      science: 'العلوم'
    };

    container.innerHTML = `
      <div class="result-card animate-bounceIn">
        <div class="result-circle result-circle-${circleClass}">
          <span class="result-score" style="color: var(--${grade.color === 'gold' ? 'gold' : grade.color})">${result.percentage}%</span>
          <span class="result-total">${result.correct}/${result.total}</span>
        </div>

        <div class="badge badge-${grade.color}" style="margin-bottom: 16px;">
          <i class="fa-solid ${grade.icon}"></i>
          ${grade.grade}
        </div>

        <h2 class="result-title">نتيجة اختبار ${subjectNames[subject] || subject}</h2>
        <p class="result-message">
          ${this.getMessage(result.percentage)}
        </p>

        <div class="result-stats">
          <div class="result-stat">
            <span class="result-stat-number text-success">${result.correct}</span>
            <span class="result-stat-label">إجابة صحيحة</span>
          </div>
          <div class="result-stat">
            <span class="result-stat-number text-danger">${result.wrong}</span>
            <span class="result-stat-label">إجابة خاطئة</span>
          </div>
          <div class="result-stat">
            <span class="result-stat-number text-primary-color">${result.score}</span>
            <span class="result-stat-label">النقاط المكتسبة</span>
          </div>
        </div>

        ${result.wrongAnswers && result.wrongAnswers.length > 0 ? `
          <div style="text-align: right; margin-bottom: 24px;">
            <h4 style="margin-bottom: 16px; color: var(--text-primary);">
              <i class="fa-solid fa-circle-xmark" style="color: var(--danger);"></i>
              الأسئلة التي أخطأت فيها:
            </h4>
            ${result.wrongAnswers.map(w => `
              <div class="weakness-card" style="margin-bottom: 12px;">
                <div class="weakness-header">
                  <span class="weakness-title">${w.question}</span>
                  <span class="badge badge-primary">${w.topic || ''}</span>
                </div>
                <div class="weakness-tips">
                  <div class="weakness-tip">
                    <i class="fa-solid fa-circle-xmark" style="color: var(--danger);"></i>
                    <span>إجابتك: <strong>${w.selectedAnswer}</strong></span>
                  </div>
                  <div class="weakness-tip">
                    <i class="fa-solid fa-circle-check" style="color: var(--success);"></i>
                    <span>الإجابة الصحيحة: <strong>${w.correctAnswer}</strong></span>
                  </div>
                  ${w.explanation ? `
                    <div class="weakness-tip">
                      <i class="fa-solid fa-lightbulb"></i>
                      <span>${w.explanation}</span>
                    </div>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="result-actions">
          <a href="${subject}-quiz.html" class="btn btn-primary">
            <i class="fa-solid fa-rotate-right"></i>
            إعادة الاختبار
          </a>
          <a href="learning-plan.html" class="btn btn-secondary">
            <i class="fa-solid fa-map"></i>
            الخطة العلاجية
          </a>
          <a href="subjects.html" class="btn btn-outline">
            <i class="fa-solid fa-book"></i>
            المواد الدراسية
          </a>
        </div>
      </div>
    `;

    if (result.percentage >= 75) {
      setTimeout(launchConfetti, 500);
      playSound('win');
    }
  },

  getMessage(percentage) {
    if (percentage >= 90) return 'أداء رائع! أنت متفوق في هذه المادة. استمر في هذا المستوى المتميز!';
    if (percentage >= 75) return 'عمل جيد جداً! لقد أجبت على معظم الأسئلة بشكل صحيح. واصل التقدم!';
    if (percentage >= 60) return 'أداء جيد! يمكنك تحسين نتيجتك بمزيد من المراجعة والتدريب.';
    if (percentage >= 50) return 'نتيجة مقبولة. راجع المواضيع التي أخطأت فيها وأعد المحاولة.';
    return 'لا تيأس! راجع الدروس مرة أخرى وتدرب أكثر. يمكنك تحقيق نتيجة أفضل!';
  }
};