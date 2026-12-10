/* Les Katanomans — moteur de livre-jeu à graphe narratif avec bonus/malus */
(function () {
  'use strict';

  var state = { workflow: null, book: null, section: null, score: 0, pendingTarget: null };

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
  var elDelta = document.getElementById('score-delta');

  function h(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function sectionNumber(id) {
    var keys = Object.keys(state.book.sections);
    return keys.indexOf(id) + 1;
  }

  function updateHud() {
    elProgress.textContent = state.section && state.section.ending
      ? 'Épilogue'
      : '§ ' + sectionNumber(state.current) + ' / ' + Object.keys(state.book.sections).length;
    elScore.textContent = '💎 Cristaux : ' + state.score;
  }

  function flashDelta(points) {
    if (!elDelta) return;
    elDelta.textContent = (points > 0 ? '+' : '') + points + ' 💎';
    elDelta.className = points >= 0 ? 'delta show gain' : 'delta show loss';
    setTimeout(function () { elDelta.className = 'delta'; }, 1600);
  }

  function showMenu() {
    state.book = null;
    elGame.hidden = true;
    elMenu.hidden = false;
  }

  function startBook(book) {
    state.book = book;
    state.score = 0;
    state.current = book.start;
    elMenu.hidden = true;
    elGame.hidden = false;
    elBookTitle.textContent = book.title;
    elKata.textContent = 'inspiré des katas ' + book.katas;
    elIntro.textContent = book.intro;
    elEnding.hidden = true;
    goto(book.start);
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function goto(id) {
    state.current = id;
    var sec = state.book.sections[id];
    state.section = sec;
    elStepText.textContent = sec.text;
    elStepCode.hidden = !sec.code;
    if (sec.code) elStepCode.querySelector('code').textContent = sec.code;
    elOptions.innerHTML = '';
    elFeedback.hidden = true;
    elFeedback.className = 'feedback';
    elEnding.hidden = true;

    if (sec.ending) {
      renderEnding(sec);
    } else {
      shuffle(sec.options).forEach(function (opt) {
        var btn = h('button', 'choice', opt.label);
        btn.addEventListener('click', function () { choose(opt); });
        elOptions.appendChild(btn);
      });
    }
    updateHud();
    window.scrollTo(0, 0);
  }

  function choose(opt) {
    var pts = opt.points || 0;
    state.score += pts;
    flashDelta(pts);
    updateHud();

    elOptions.innerHTML = '';
    elFeedback.hidden = false;
    elFeedback.className = 'feedback ' + (pts >= 0 ? 'right' : 'wrong');
    elFeedback.textContent = opt.feedback || '';

    state.pendingTarget = opt.target;
    var nextBtn = h('button', 'choice continue', 'Continuer…');
    nextBtn.addEventListener('click', function () {
      goto(state.pendingTarget);
    });
    elOptions.appendChild(nextBtn);
    nextBtn.focus();
  }

  function grade() {
    var grades = state.book.grades;
    for (var i = 0; i < grades.length; i++) {
      if (state.score >= grades[i].min) return grades[i];
    }
    return grades[grades.length - 1];
  }

  function renderEnding(sec) {
    var g = grade();
    var win = sec.ending === 'win';
    elEnding.hidden = false;
    elEnding.className = win ? 'ending win' : 'ending lose';
    elEnding.innerHTML =
      '<span class="emoji">' + g.emoji + '</span>' +
      '<strong>' + g.label + '</strong>' +
      '<span>' + state.score + ' cristaux</span>';

    var replay = h('button', 'choice continue', '↻ Rejouer ce livre');
    replay.addEventListener('click', function () { startBook(state.book); });
    var back = h('button', 'choice', '⚓ Retour à la bibliothèque');
    back.addEventListener('click', showMenu);
    elOptions.appendChild(replay);
    elOptions.appendChild(back);
  }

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
        left.appendChild(h('span', 'num', book.title.split('— ')[0].trim()));
        left.appendChild(document.createTextNode(' — ' + book.title.split('— ')[1]));
        var right = h('span', 'kata-ref', book.katas.split(' · ').length + ' katas');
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
