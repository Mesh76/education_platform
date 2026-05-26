const Storage = {

  KEYS: {
    STUDENT_NAME: 'edu_student_name',
    QUIZ_RESULTS: 'edu_quiz_results',
    GAME_SCORES: 'edu_game_scores',
    PROGRESS: 'edu_progress',
    SETTINGS: 'edu_settings',
    LAST_VISIT: 'edu_last_visit'
  },

  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('Storage get error:', e);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  },

  clearAll() {
    try {
      Object.values(this.KEYS).forEach(key => localStorage.removeItem(key));
      return true;
    } catch (e) {
      return false;
    }
  },

  getStudentName() {
    return this.get(this.KEYS.STUDENT_NAME) || 'الطالب';
  },

  setStudentName(name) {
    return this.set(this.KEYS.STUDENT_NAME, name);
  },

  saveQuizResult(subject, result) {
    const results = this.get(this.KEYS.QUIZ_RESULTS) || {};
    if (!results[subject]) results[subject] = [];
    results[subject].unshift({
      ...result,
      date: new Date().toISOString(),
      timestamp: Date.now()
    });
    if (results[subject].length > 10) {
      results[subject] = results[subject].slice(0, 10);
    }
    return this.set(this.KEYS.QUIZ_RESULTS, results);
  },

  getQuizResults(subject) {
    const results = this.get(this.KEYS.QUIZ_RESULTS) || {};
    return results[subject] || [];
  },

  getAllQuizResults() {
    return this.get(this.KEYS.QUIZ_RESULTS) || {};
  },

  getLatestQuizResult(subject) {
    const results = this.getQuizResults(subject);
    return results.length > 0 ? results[0] : null;
  },

  getBestScore(subject) {
    const results = this.getQuizResults(subject);
    if (results.length === 0) return 0;
    return Math.max(...results.map(r => r.percentage || 0));
  },

  saveGameScore(game, score) {
    const scores = this.get(this.KEYS.GAME_SCORES) || {};
    if (!scores[game]) scores[game] = [];
    scores[game].unshift({
      score,
      date: new Date().toISOString(),
      timestamp: Date.now()
    });
    if (scores[game].length > 10) {
      scores[game] = scores[game].slice(0, 10);
    }
    return this.set(this.KEYS.GAME_SCORES, scores);
  },

  getGameScores(game) {
    const scores = this.get(this.KEYS.GAME_SCORES) || {};
    return scores[game] || [];
  },

  getBestGameScore(game) {
    const scores = this.getGameScores(game);
    if (scores.length === 0) return 0;
    return Math.max(...scores.map(s => s.score || 0));
  },

  updateProgress(subject, topic, completed) {
    const progress = this.get(this.KEYS.PROGRESS) || {};
    if (!progress[subject]) progress[subject] = {};
    progress[subject][topic] = {
      completed,
      date: new Date().toISOString()
    };
    return this.set(this.KEYS.PROGRESS, progress);
  },

  getProgress(subject) {
    const progress = this.get(this.KEYS.PROGRESS) || {};
    return progress[subject] || {};
  },

  getOverallProgress() {
    const progress = this.get(this.KEYS.PROGRESS) || {};
    const allResults = this.getAllQuizResults();
    
    const subjects = ['math', 'arabic', 'english', 'science'];
    const stats = {};
    
    subjects.forEach(subject => {
      const results = allResults[subject] || [];
      const bestScore = this.getBestScore(subject);
      stats[subject] = {
        attempts: results.length,
        bestScore,
        lastScore: results.length > 0 ? results[0].percentage : 0,
        progress: progress[subject] || {}
      };
    });
    
    return stats;
  },

  getWeakTopics(subject) {
    const results = this.getQuizResults(subject);
    if (results.length === 0) return [];
    
    const topicScores = {};
    
    results.forEach(result => {
      if (result.wrongAnswers) {
        result.wrongAnswers.forEach(wrong => {
          const topic = wrong.topic || 'عام';
          if (!topicScores[topic]) topicScores[topic] = { wrong: 0, total: 0 };
          topicScores[topic].wrong++;
          topicScores[topic].total++;
        });
      }
      if (result.correctAnswers) {
        result.correctAnswers.forEach(correct => {
          const topic = correct.topic || 'عام';
          if (!topicScores[topic]) topicScores[topic] = { wrong: 0, total: 0 };
          topicScores[topic].total++;
        });
      }
    });
    
    return Object.entries(topicScores)
      .map(([topic, scores]) => ({
        topic,
        errorRate: scores.total > 0 ? (scores.wrong / scores.total) * 100 : 0,
        wrong: scores.wrong,
        total: scores.total
      }))
      .sort((a, b) => b.errorRate - a.errorRate);
  },

  getSettings() {
    return this.get(this.KEYS.SETTINGS) || {
      sound: true,
      animations: true,
      timerEnabled: true
    };
  },

  saveSettings(settings) {
    return this.set(this.KEYS.SETTINGS, settings);
  },

  updateLastVisit() {
    return this.set(this.KEYS.LAST_VISIT, new Date().toISOString());
  },

  getLastVisit() {
    return this.get(this.KEYS.LAST_VISIT);
  },

  resetQuizResults() {
    return this.remove(this.KEYS.QUIZ_RESULTS);
  },

  resetGameScores() {
    return this.remove(this.KEYS.GAME_SCORES);
  },

  resetProgress() {
    return this.remove(this.KEYS.PROGRESS);
  },

  resetAll() {
    this.clearAll();
    return true;
  },

  getTotalStats() {
    const allResults = this.getAllQuizResults();
    const allScores = this.get(this.KEYS.GAME_SCORES) || {};
    
    let totalQuizzes = 0;
    let totalCorrect = 0;
    let totalQuestions = 0;
    
    Object.values(allResults).forEach(subjectResults => {
      subjectResults.forEach(result => {
        totalQuizzes++;
        totalCorrect += result.correct || 0;
        totalQuestions += result.total || 0;
      });
    });
    
    let totalGames = 0;
    Object.values(allScores).forEach(gameScores => {
      totalGames += gameScores.length;
    });
    
    return {
      totalQuizzes,
      totalCorrect,
      totalQuestions,
      totalGames,
      accuracy: totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0
    };
  }
};