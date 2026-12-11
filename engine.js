/* Les Katanomans — moteur de livre-jeu à graphe narratif avec bonus/malus */
(function () {
  'use strict';

  var state = { workflow: null, book: null, section: null, score: 0, pendingTarget: null, current: null };

  var elMenu = document.getElementById('menu');
  var elGame = document.getElementById('game');
  var elHud = document.getElementById('hud');
  var elBack = document.getElementById('back');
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
    return Object.keys(state.book.sections).indexOf(id) + 1;
  }

  function updateHud() {
    elProgress.textContent = state.section && state.section.ending
      ? 'Épilogue'
      : '§ ' + sectionNumber(state.current) + ' / ' + Object.keys(state.book.sections).length;
    elScore.textContent = '💎 ' + state.score;
  }

  function flashDelta(points) {
    if (!elDelta) return;
    elDelta.textContent = (points > 0 ? '+' : '') + points + ' 💎';
    elDelta.className = 'delta show ' + (points >= 0 ? 'gain' : 'loss');
    setTimeout(function () { elDelta.className = 'delta'; }, 1600);
  }

  function showMenu() {
    state.book = null;
    elGame.hidden = true;
    elHud.hidden = true;
    elMenu.hidden = false;
    closeAllBooks();
  }

  function closeAllBooks() {
    [].forEach.call(elMenu.querySelectorAll('.book.open'), function (b) {
      b.classList.remove('open');
      b.querySelector('.book-detail').hidden = true;
    });
  }

  function toggleBook(bookCard) {
    var wasOpen = bookCard.classList.contains('open');
    closeAllBooks();
    if (!wasOpen) {
      bookCard.classList.add('open');
      bookCard.querySelector('.book-detail').hidden = false;
    }
  }

  function startBook(book) {
    state.book = book;
    state.score = 0;
    state.current = book.start;
    elMenu.hidden = true;
    elGame.hidden = false;
    elHud.hidden = false;
    elEnding.hidden = true;
    goto(book.start);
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
    elEnding.hidden = false;
    elEnding.className = sec.ending === 'win' ? 'ending win' : 'ending lose';
    elEnding.innerHTML =
      '<span class="emoji">' + g.emoji + '</span>' +
      '<strong>' + g.label + '</strong>' +
      '<span>' + state.score + ' cristaux</span>';

    elOptions.innerHTML = '';
    var replay = h('button', 'choice continue', '↻ Rejouer ce livre');
    replay.addEventListener('click', function () { startBook(state.book); });
    var back = h('button', 'choice', '⚓ Retour à la bibliothèque');
    back.addEventListener('click', showMenu);
    elOptions.appendChild(replay);
    elOptions.appendChild(back);
  }

  elBack.addEventListener('click', function (e) { e.preventDefault(); showMenu(); });

  fetch('workflow.json')
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (data) {
      state.workflow = data;
      data.books.forEach(function (book) {
        var card = h('div', 'book');

        var head = h('div', 'book-head');
        var left = h('span');
        left.appendChild(h('span', 'num', book.title.split('— ')[0].trim()));
        left.appendChild(document.createTextNode(' — ' + book.title.split('— ')[1]));
        head.appendChild(left);
        var right = h('span', 'kata-ref', book.katas.split(' · ').length + ' katas');
        right.appendChild(document.createTextNode(' '));
        right.appendChild(h('span', 'chevron', '›'));
        head.appendChild(right);
        card.appendChild(head);

        var detail = h('div', 'book-detail');
        detail.hidden = true;
        detail.appendChild(h('p', 'kata-tag', 'inspiré des katas ' + book.katas));
        detail.appendChild(h('p', 'intro', book.intro));
        var startBtn = h('button', 'choice start', 'Commencer ce livre…');
        startBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          startBook(book);
        });
        detail.appendChild(startBtn);
        card.appendChild(detail);

        head.addEventListener('click', function () { toggleBook(card); });

        elMenu.appendChild(card);
      });
    })
    .catch(function (err) {
      elMenu.appendChild(h('p', 'error',
        'Impossible de charger workflow.json (' + err.message + '). ' +
        'Servez ce dossier, par exemple : python3 -m http.server'));
    });
})();
