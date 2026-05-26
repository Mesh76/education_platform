const MemoryGame = {
  cards: [],
  flippedCards: [],
  matchedPairs: 0,
  totalPairs: 8,
  moves: 0,
  score: 0,
  timer: null,
  timeElapsed: 0,
  isLocked: false,
  currentSet: 'arabic',

  init(set = 'arabic') {
    this.currentSet = set;
    this.cards = [];
    this.flippedCards = [];
    this.matchedPairs = 0;
    this.moves = 0;
    this.score = 0;
    this.timeElapsed = 0;
    this.isLocked = false;

    clearInterval(this.timer);

    const cardSet = PLATFORM_DATA.memoryCardSets[set] || PLATFORM_DATA.memoryCardSets.arabic;
    const pairs = [...cardSet, ...cardSet].map((card, index) => ({
      ...card,
      uniqueId: index,
      isFlipped: false,
      isMatched: false
    }));

    this.cards = shuffleArray(pairs);
    this.totalPairs = cardSet.length;

    this.render();
    this.startTimer();
  },

  startTimer() {
    this.timer = setInterval(() => {
      this.timeElapsed++;
      this.updateScoreboard();
    }, 1000);
  },

  render() {
    const board = document.getElementById('memory-board');
    if (!board) return;

    board.innerHTML = this.cards.map((card, index) => `
      <div class="memory-card" id="memory-card-${index}" onclick="MemoryGame.flipCard(${index})">
        <div class="memory-card-inner">
          <div class="memory-card-front">
            <i class="fa-solid fa-question"></i>
          </div>
          <div class="memory-card-back">
            ${card.display}
          </div>
        </div>
      </div>
    `).join('');

    this.updateScoreboard();
  },

  flipCard(index) {
    if (this.isLocked) return;
    const card = this.cards[index];
    const cardEl = document.getElementById(`memory-card-${index}`);

    if (!cardEl || card.isFlipped || card.isMatched) return;

    card.isFlipped = true;
    cardEl.classList.add('flipped');
    this.flippedCards.push(index);
    playSound('click');

    if (this.flippedCards.length === 2) {
      this.moves++;
      this.isLocked = true;
      this.checkMatch();
    }

    this.updateScoreboard();
  },

  checkMatch() {
    const [i1, i2] = this.flippedCards;
    const card1 = this.cards[i1];
    const card2 = this.cards[i2];

    if (card1.value === card2.value) {
      setTimeout(() => {
        card1.isMatched = true;
        card2.isMatched = true;

        const el1 = document.getElementById(`memory-card-${i1}`);
        const el2 = document.getElementById(`memory-card-${i2}`);

        if (el1) el1.classList.add('matched');
        if (el2) el2.classList.add('matched');

        this.matchedPairs++;
        this.score += 20;
        this.flippedCards = [];
        this.isLocked = false;

        playSound('correct');
        showToast('أحسنت! وجدت زوجاً متطابقاً!', 'success', 1500);

        this.updateScoreboard();

        if (this.matchedPairs === this.totalPairs) {
          this.gameWon();
        }
      }, 600);
    } else {
      setTimeout(() => {
        const el1 = document.getElementById(`memory-card-${i1}`);
        const el2 = document.getElementById(`memory-card-${i2}`);

        if (el1) el1.classList.remove('flipped');
        if (el2) el2.classList.remove('flipped');

        this.cards[i1].isFlipped = false;
        this.cards[i2].isFlipped = false;
        this.flippedCards = [];
        this.isLocked = false;

        playSound('wrong');
      }, 1000);
    }
  },

  gameWon() {
    clearInterval(this.timer);

    const finalScore = Math.max(0, this.score - (this.moves * 2) + Math.max(0, 300 - this.timeElapsed));
    Storage.saveGameScore('memory', finalScore);

    setTimeout(() => {
      launchConfetti();
      playSound('win');

      const modal = document.createElement('div');
      modal.className = 'modal-overlay active';
      modal.innerHTML = `
        <div class="modal" style="text-align: center;">
          <div style="font-size: 4rem; margin-bottom: 16px;">
            <i class="fa-solid fa-trophy" style="color: var(--gold);"></i>
          </div>
          <h2 style="margin-bottom: 8px; color: var(--text-primary);">مبروك! لقد فزت!</h2>
          <p style="color: var(--text-secondary); margin-bottom: 24px;">
            أكملت اللعبة في ${this.timeElapsed} ثانية بـ ${this.moves} حركة
          </p>
          <div class="result-stats" style="margin-bottom: 24px;">
            <div class="result-stat">
              <span class="result-stat-number text-gold">${finalScore}</span>
              <span class="result-stat-label">النقاط</span>
            </div>
            <div class="result-stat">
              <span class="result-stat-number text-primary-color">${this.moves}</span>
              <span class="result-stat-label">الحركات</span>
            </div>
            <div class="result-stat">
              <span class="result-stat-number text-success">${this.timeElapsed}ث</span>
              <span class="result-stat-label">الوقت</span>
            </div>
          </div>
          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn-primary" onclick="MemoryGame.init('${this.currentSet}'); this.closest('.modal-overlay').remove();">
              <i class="fa-solid fa-rotate-right"></i>
              العب مجدداً
            </button>
            <a href="games.html" class="btn btn-outline">
              <i class="fa-solid fa-gamepad"></i>
              الألعاب
            </a>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }, 500);
  },

  updateScoreboard() {
    const scoreEl = document.getElementById('memory-score');
    const movesEl = document.getElementById('memory-moves');
    const timeEl = document.getElementById('memory-time');
    const pairsEl = document.getElementById('memory-pairs');

    if (scoreEl) scoreEl.textContent = this.score;
    if (movesEl) movesEl.textContent = this.moves;
    if (timeEl) timeEl.textContent = this.timeElapsed + 'ث';
    if (pairsEl) pairsEl.textContent = `${this.matchedPairs}/${this.totalPairs}`;
  },

  reset() {
    this.init(this.currentSet);
  }
};

const WordMatchGame = {
  pairs: [],
  selectedLeft: null,
  selectedRight: null,
  matchedCount: 0,
  score: 0,
  moves: 0,
  currentSet: 'arabicEnglish',

  init(set = 'arabicEnglish') {
    this.currentSet = set;
    this.pairs = [];
    this.selectedLeft = null;
    this.selectedRight = null;
    this.matchedCount = 0;
    this.score = 0;
    this.moves = 0;

    const setData = PLATFORM_DATA.wordMatchSets[set] || PLATFORM_DATA.wordMatchSets.arabicEnglish;
    this.pairs = shuffleArray(setData).slice(0, 6);

    this.render();
  },

  render() {
    const leftCol = document.getElementById('left-column');
    const rightCol = document.getElementById('right-column');
    if (!leftCol || !rightCol) return;

    const leftItems = this.pairs.map((pair, i) => {
      const key = Object.keys(pair)[0];
      return { text: pair[key], index: i, side: 'left' };
    });

    const rightItems = shuffleArray(this.pairs.map((pair, i) => {
      const keys = Object.keys(pair);
      const key = keys[1] || keys[0];
      return { text: pair[key], index: i, side: 'right' };
    }));

    leftCol.innerHTML = leftItems.map(item => `
      <div class="word-item" id="left-${item.index}" onclick="WordMatchGame.selectItem('left', ${item.index})">
        ${item.text}
      </div>
    `).join('');

    rightCol.innerHTML = rightItems.map(item => `
      <div class="word-item" id="right-${item.index}" onclick="WordMatchGame.selectItem('right', ${item.index})">
        ${item.text}
      </div>
    `).join('');

    this.updateScore();
  },

  selectItem(side, index) {
    const el = document.getElementById(`${side}-${index}`);
    if (!el || el.classList.contains('matched')) return;

    if (side === 'left') {
      if (this.selectedLeft !== null) {
        const prevEl = document.getElementById(`left-${this.selectedLeft}`);
        if (prevEl) prevEl.classList.remove('selected');
      }
      this.selectedLeft = index;
      el.classList.add('selected');
    } else {
      if (this.selectedRight !== null) {
        const prevEl = document.getElementById(`right-${this.selectedRight}`);
        if (prevEl) prevEl.classList.remove('selected');
      }
      this.selectedRight = index;
      el.classList.add('selected');
    }

    playSound('click');

    if (this.selectedLeft !== null && this.selectedRight !== null) {
      this.checkMatch();
    }
  },

  checkMatch() {
    this.moves++;
    const leftEl = document.getElementById(`left-${this.selectedLeft}`);
    const rightEl = document.getElementById(`right-${this.selectedRight}`);

    if (this.selectedLeft === this.selectedRight) {
      if (leftEl) { leftEl.classList.remove('selected'); leftEl.classList.add('matched'); }
      if (rightEl) { rightEl.classList.remove('selected'); rightEl.classList.add('matched'); }

      this.matchedCount++;
      this.score += 15;
      playSound('correct');
      showToast('إجابة صحيحة!', 'success', 1500);

      if (this.matchedCount === this.pairs.length) {
        setTimeout(() => this.gameWon(), 500);
      }
    } else {
      if (leftEl) { leftEl.classList.add('wrong'); }
      if (rightEl) { rightEl.classList.add('wrong'); }

      playSound('wrong');

      setTimeout(() => {
        if (leftEl) { leftEl.classList.remove('selected', 'wrong'); }
        if (rightEl) { rightEl.classList.remove('selected', 'wrong'); }
      }, 800);
    }

    this.selectedLeft = null;
    this.selectedRight = null;
    this.updateScore();
  },

  gameWon() {
    Storage.saveGameScore('wordmatch', this.score);
    launchConfetti();
    playSound('win');

    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
      <div class="modal" style="text-align: center;">
        <div style="font-size: 4rem; margin-bottom: 16px;">
          <i class="fa-solid fa-star" style="color: var(--gold);"></i>
        </div>
        <h2 style="margin-bottom: 8px; color: var(--text-primary);">ممتاز! أتممت المطابقة!</h2>
        <p style="color: var(--text-secondary); margin-bottom: 24px;">
          طابقت جميع الكلمات بنجاح في ${this.moves} محاولة
        </p>
        <div class="result-stats" style="margin-bottom: 24px;">
          <div class="result-stat">
            <span class="result-stat-number text-gold">${this.score}</span>
            <span class="result-stat-label">النقاط</span>
          </div>
          <div class="result-stat">
            <span class="result-stat-number text-primary-color">${this.moves}</span>
            <span class="result-stat-label">المحاولات</span>
          </div>
        </div>
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="WordMatchGame.init('${this.currentSet}'); this.closest('.modal-overlay').remove();">
            <i class="fa-solid fa-rotate-right"></i>
            العب مجدداً
          </button>
          <a href="games.html" class="btn btn-outline">
            <i class="fa-solid fa-gamepad"></i>
            الألعاب
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  updateScore() {
    const scoreEl = document.getElementById('wordmatch-score');
    const movesEl = document.getElementById('wordmatch-moves');
    const matchedEl = document.getElementById('wordmatch-matched');

    if (scoreEl) scoreEl.textContent = this.score;
    if (movesEl) movesEl.textContent = this.moves;
    if (matchedEl) matchedEl.textContent = `${this.matchedCount}/${this.pairs.length}`;
  },

  reset() {
    this.init(this.currentSet);
  }
};

const SpellingGame = {
  words: [],
  currentWordIndex: 0,
  selectedLetters: [],
  score: 0,
  streak: 0,
  level: 'easy',
  totalWords: 5,

  init(level = 'easy') {
    this.level = level;
    this.currentWordIndex = 0;
    this.selectedLetters = [];
    this.score = 0;
    this.streak = 0;

    const wordSet = PLATFORM_DATA.spellingWords[level] || PLATFORM_DATA.spellingWords.easy;
    this.words = shuffleArray(wordSet).slice(0, this.totalWords);

    this.renderWord();
    this.updateScore();
  },

  renderWord() {
    const word = this.words[this.currentWordIndex];
    if (!word) return;

    this.selectedLetters = [];

    const letters = shuffleArray(word.word.split(''));

    const hintEl = document.getElementById('spelling-hint');
    const imageEl = document.getElementById('spelling-image');
    const letterTilesEl = document.getElementById('letter-tiles');
    const answerTilesEl = document.getElementById('answer-tiles');
    const progressEl = document.getElementById('spelling-progress');

    if (hintEl) hintEl.textContent = word.hint;
    if (imageEl) {
      imageEl.src = word.image;
      imageEl.alt = word.hint;
    }

    if (letterTilesEl) {
      letterTilesEl.innerHTML = letters.map((letter, i) => `
        <div class="letter-tile" id="letter-${i}" onclick="SpellingGame.selectLetter(${i}, '${letter}')">
          ${letter}
        </div>
      `).join('');
    }

    if (answerTilesEl) {
      answerTilesEl.innerHTML = word.word.split('').map((_, i) => `
        <div class="answer-tile empty" id="answer-${i}"></div>
      `).join('');
    }

    if (progressEl) {
      progressEl.textContent = `الكلمة ${this.currentWordIndex + 1} من ${this.totalWords}`;
    }

    this.updateScore();
  },

  selectLetter(index, letter) {
    const letterEl = document.getElementById(`letter-${index}`);
    if (!letterEl || letterEl.classList.contains('used')) return;

    letterEl.classList.add('used');
    this.selectedLetters.push({ index, letter });
    playSound('click');

    const answerIndex = this.selectedLetters.length - 1;
    const answerEl = document.getElementById(`answer-${answerIndex}`);
    if (answerEl) {
      answerEl.textContent = letter;
      answerEl.classList.remove('empty');
      answerEl.dataset.letterIndex = index;
      answerEl.onclick = () => this.removeLetter(answerIndex);
    }

    const word = this.words[this.currentWordIndex];
    if (this.selectedLetters.length === word.word.length) {
      this.checkAnswer();
    }
  },

  removeLetter(answerIndex) {
    const answerEl = document.getElementById(`answer-${answerIndex}`);
    if (!answerEl || !answerEl.textContent) return;

    const letterIndex = parseInt(answerEl.dataset.letterIndex);
    const letterEl = document.getElementById(`letter-${letterIndex}`);
    if (letterEl) letterEl.classList.remove('used');

    this.selectedLetters = this.selectedLetters.filter((_, i) => i !== answerIndex);

    const word = this.words[this.currentWordIndex];
    const answerTilesEl = document.getElementById('answer-tiles');
    if (answerTilesEl) {
      answerTilesEl.innerHTML = word.word.split('').map((_, i) => {
        const sel = this.selectedLetters[i];
        return `
          <div class="answer-tile ${sel ? '' : 'empty'}" id="answer-${i}" 
               ${sel ? `data-letter-index="${sel.index}" onclick="SpellingGame.removeLetter(${i})"` : ''}>
            ${sel ? sel.letter : ''}
          </div>
        `;
      }).join('');
    }
  },

  checkAnswer() {
    const word = this.words[this.currentWordIndex];
    const answer = this.selectedLetters.map(s => s.letter).join('');
    const isCorrect = answer === word.word;

    const answerTiles = document.querySelectorAll('.answer-tile');

    if (isCorrect) {
      answerTiles.forEach(tile => tile.classList.add('correct'));
      this.score += 20 + (this.streak * 5);
      this.streak++;
      playSound('correct');
      showToast(`صحيح! ${word.word}`, 'success', 1500);

      setTimeout(() => this.nextWord(), 1500);
    } else {
      answerTiles.forEach(tile => tile.classList.add('wrong'));
      this.streak = 0;
      playSound('wrong');
      showToast(`خطأ! الكلمة الصحيحة: ${word.word}`, 'error', 2000);

      setTimeout(() => {
        answerTiles.forEach(tile => tile.classList.remove('wrong'));
        this.resetCurrentWord();
      }, 1500);
    }

    this.updateScore();
  },

  resetCurrentWord() {
    this.selectedLetters = [];
    const word = this.words[this.currentWordIndex];
    const letters = shuffleArray(word.word.split(''));

    const letterTilesEl = document.getElementById('letter-tiles');
    if (letterTilesEl) {
      letterTilesEl.innerHTML = letters.map((letter, i) => `
        <div class="letter-tile" id="letter-${i}" onclick="SpellingGame.selectLetter(${i}, '${letter}')">
          ${letter}
        </div>
      `).join('');
    }

    const answerTilesEl = document.getElementById('answer-tiles');
    if (answerTilesEl) {
      answerTilesEl.innerHTML = word.word.split('').map((_, i) => `
        <div class="answer-tile empty" id="answer-${i}"></div>
      `).join('');
    }
  },

  nextWord() {
    this.currentWordIndex++;
    if (this.currentWordIndex >= this.totalWords) {
      this.gameWon();
    } else {
      this.renderWord();
    }
  },

  gameWon() {
    Storage.saveGameScore('spelling', this.score);
    launchConfetti();
    playSound('win');

    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
      <div class="modal" style="text-align: center;">
        <div style="font-size: 4rem; margin-bottom: 16px;">
          <i class="fa-solid fa-award" style="color: var(--gold);"></i>
        </div>
        <h2 style="margin-bottom: 8px; color: var(--text-primary);">رائع! أتممت جميع الكلمات!</h2>
        <p style="color: var(--text-secondary); margin-bottom: 24px;">
          لقد أكملت لعبة ترتيب الحروف بنجاح
        </p>
        <div class="result-stats" style="margin-bottom: 24px;">
          <div class="result-stat">
            <span class="result-stat-number text-gold">${this.score}</span>
            <span class="result-stat-label">النقاط</span>
          </div>
          <div class="result-stat">
            <span class="result-stat-number text-success">${this.totalWords}</span>
            <span class="result-stat-label">كلمة مكتملة</span>
          </div>
        </div>
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="SpellingGame.init('${this.level}'); this.closest('.modal-overlay').remove();">
            <i class="fa-solid fa-rotate-right"></i>
            العب مجدداً
          </button>
          <a href="games.html" class="btn btn-outline">
            <i class="fa-solid fa-gamepad"></i>
            الألعاب
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  updateScore() {
    const scoreEl = document.getElementById('spelling-score');
    const streakEl = document.getElementById('spelling-streak');

    if (scoreEl) scoreEl.textContent = this.score;
    if (streakEl) streakEl.textContent = this.streak;
  },

  reset() {
    this.init(this.level);
  }
};