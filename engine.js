/* Les Katanomans — moteur de workflow (texte → réponses → points → graduation) */
(function () {
  'use strict';

  var state = { workflow: null, step: 0, score: 0, max: 0, answered: false };

  var elMenu = document.getElementById('menu');
  var elGame = document.getElementById('game');
  var elBookTitle = document.getElementById('book-title');
  var elKata = document.getElementById('book-kata');
  var elIntro = document.getElementById('intro');
  var elStepText = document.getElementById('step-text');
  var elStepCode = document.getElementById('step-code');
  var elOptions = document.getElementById('options');
  var elFeedback = document.getElementById('feedback');
  var elProgress = document.getElementById('progress');
  var elScore = document.getElementById('score');
  var elEnding = document.getElementById('ending');

  function h(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function updateHud() {
    var book = state.book;
    var total = book.steps.length;
    elProgress.textContent = 'Étape ' + Math.min(state.step + 1, total) + ' / ' + total;
    elScore.textContent = 'Score : ' + state.score + ' / ' + state.max;
  }

  function showMenu() {
    state.book = null;
    elGame.hidden = true;
    elMenu.hidden = false;
  }

  function startBook(book) {
    state.book = book;
    state.step = 0;
    state.score = 0;
    state.max = 0;
    book.steps.forEach(function (s) {
      s.options.forEach(function (o) {
        if (o.points) state.max += o.points;
      });
    });
    elMenu.hidden = true;
    elGame.hidden = false;
    elBookTitle.textContent = book.title;
    elKata.textContent = 'inspiré du kata ' + book.kata;
    elIntro.textContent = book.intro;
    elEnding.hidden = true;
    renderStep();
  }

  function renderStep() {
    state.answered = false;
    var step = state.book.steps[state.step];
    elStepText.textContent = step.text;
    elStepCode.hidden = !step.code;
    if (step.code) elStepCode.querySelector('code').textContent = step.code;
    elOptions.innerHTML = '';
    elFeedback.hidden = true;
    elFeedback.className = 'feedback';
    elEnding.hidden = true;

    step.options.forEach(function (opt) {
      var btn = h('button', 'choice', opt.label);
      btn.addEventListener('click', function () { answer(opt, btn); });
      elOptions.appendChild(btn);
    });
    updateHud();
    window.scrollTo(0, 0);
  }

  function answer(opt, btn) {
    if (state.answered) return;
    var step = state.book.steps[state.step];

    if (!opt.correct) {
      elFeedback.hidden = false;
      elFeedback.className = 'feedback wrong';
      elFeedback.textContent = opt.feedback || 'Raté — réfléchissez encore.';
      btn.disabled = true;
      btn.classList.add('rejected');
      return;
    }

    state.answered = true;
    state.score += opt.points || 0;
    elFeedback.hidden = false;
    elFeedback.className = 'feedback right';
    elFeedback.textContent = '✔ +' + (opt.points || 0) + ' points — ' + opt.feedback;
    updateHud();

    elOptions.innerHTML = '';
    var nextBtn = h('button', 'choice continue',
      state.step + 1 < state.book.steps.length ? 'Continuer…' : 'Voir la graduation…');
    nextBtn.addEventListener('click', function () {
      state.step++;
      if (state.step < state.book.steps.length) {
        renderStep();
      } else {
        renderEnding();
      }
    });
    elOptions.appendChild(nextBtn);
  }

  function renderEnding() {
    var book = state.book;
    var pct = state.max ? Math.round((state.score / state.max) * 100) : 0;
    var g = state.workflowGradesFor(pct);

    elProgress.textContent = 'Terminé';
    elScore.textContent = 'Score final : ' + state.score + ' / ' + state.max + ' (' + pct + ' %)';
    elStepText.textContent = book.ending;
    elStepCode.hidden = true;
    elOptions.innerHTML = '';
    elFeedback.hidden = true;
    elEnding.hidden = false;
    elEnding.innerHTML = '<span class="emoji">' + g.emoji + '</span><strong>' + g.label +
      '</strong><span>' + state.score + ' / ' + state.max + ' points — ' + pct + ' %</span>';

    var replay = h('button', 'choice continue', '↻ Rejouer ce tome');
    replay.addEventListener('click', function () { startBook(book); });
    var back = h('button', 'choice', '⚓ Retour à la bibliothèque');
    back.addEventListener('click', showMenu);
    elOptions.appendChild(replay);
    elOptions.appendChild(back);
    window.scrollTo(0, 0);
  }

  state.workflowGradesFor = function (pct) {
    var grades = state.workflow.grades;
    for (var i = 0; i < grades.length; i++) {
      if (pct >= grades[i].min) return grades[i];
    }
    return grades[grades.length - 1];
  };

  fetch('workflow.json')
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (data) {
      state.workflow = data;
      data.books.forEach(function (book) {
        var a = h('a', 'book');
        var left = h('span');
        left.appendChild(h('span', 'num', book.id.replace('tome-', 'Tome ')));
        left.appendChild(document.createTextNode(' — ' + book.title.split('— ')[1]));
        var right = h('span', 'kata-ref', book.kata);
        a.appendChild(left);
        a.appendChild(right);
        a.href = '#';
        a.addEventListener('click', function (e) {
          e.preventDefault();
          startBook(book);
        });
        elMenu.appendChild(a);
      });
    })
    .catch(function (err) {
      elMenu.appendChild(h('p', 'error',
        'Impossible de charger workflow.json (' + err.message + '). ' +
        'Servez ce dossier, par exemple : python3 -m http.server'));
    });
})();
