// Minimal, readable quiz app data + logic
  const data = {
    "HTML": {
      "Basics": [
        {
          q: "What does HTML stand for?",
          options: ["Hyperlinks and Text Markup Language","HyperText Markup Language","Home Tool Markup Language","Hyper Trainer Markup Language"],
          a: 1
        },
        {
          q: "Which tag adds a link?",
          options: ["<a>","<link>","<href>","<url>"],
          a: 0
        },
        {
          q: "Which element is used for the largest heading?",
          options: ["<h1>","<heading>","<h6>","<title>"],
          a: 0
        },
        {
          q: "Which attribute is used to provide alternative text for an image?",
          options: ["alt","src","title","desc"],
          a: 0
        },
        {
          q: "Which tag creates an unordered list?",
          options: ["<ul>","<ol>","<li>","<list>"],
          a: 0
        }
      ],
      "Forms & Inputs": [
        {
          q: "Which input type is used for multi-line text?",
          options: ["<textarea> (element)","<input type='text'>","<input type='textarea'>","<multitext>"],
          a: 0
        },
        {
          q: "Which attribute groups radio buttons?",
          options: ["name","id","value","group"],
          a: 0
        },
        {
          q: "Which attribute sets a default value in an input?",
          options: ["value","default","placeholder","start"],
          a: 0
        },
        {
          q: "Which element submits a form?",
          options: ["<button type='submit'>","<a>","<input type='button'>","<form>"],
          a: 0
        },
        {
          q: "To validate email in HTML only, which input type is useful?",
          options: ["email","text","tel","validate"],
          a: 0
        }
      ]
    },

    "CSS": {
      "Selectors": [
        {
          q: "Which selector targets an element by id?",
          options: ["#id",".class","element","*"],
          a: 0
        },
        {
          q: "Which selects all p inside div?",
          options: ["div p","div > p","p div","div + p"],
          a: 0
        },
        {
          q: "Which pseudo-class applies on hover?",
          options: [":hover",":active",":focus",":visited"],
          a: 0
        },
        {
          q: "What property changes text color?",
          options: ["color","font-color","text-color","fill"],
          a: 0
        },
        {
          q: "How to make text bold?",
          options: ["font-weight: bold","text-style: bold","font: bold","font-weight: 7"],
          a: 0
        }
      ],
      "Layout": [
        {
          q: "Which layout model uses flex containers?",
          options: ["Flexbox","Grid","Float","Table"],
          a: 0
        },
        {
          q: "Which property controls grid columns?",
          options: ["grid-template-columns","grid-columns","columns","grid-cols"],
          a: 0
        },
        {
          q: "To center horizontally using flex, use:",
          options: ["justify-content:center","align-items:center","align-content:center","center:both"],
          a: 0
        },
        {
          q: "What does 'display: none' do?",
          options: ["Removes from layout and hides","Makes transparent","Hides but keeps space","Disables element"],
          a: 0
        },
        {
          q: "Which property adds space inside an element?",
          options: ["padding","margin","gap","space"],
          a: 0
        }
      ]
    },

    "JavaScript": {
      "Basics": [
        {
          q: "Which keyword declares a block-scoped variable?",
          options: ["let","var","const","def"],
          a: 0
        },
        {
          q: "How to create a function named greet?",
          options: ["function greet() {}", "def greet() {}", "fun greet() {}", "create function greet() {}"],
          a: 0
        },
        {
          q: "Which is a way to log to console?",
          options: ["console.log()","print()","echo()","log()"],
          a: 0
        },
        {
          q: "How to convert string '5' to number 5?",
          options: ["Number('5')","'5'.toInt()","int('5')","parse('5')"],
          a: 0
        },
        {
          q: "Which method adds an item to end of an array?",
          options: ["push()","add()","append()","insert()"],
          a: 0
        }
      ],
      "DOM & Events": [
        {
          q: "Which selects an element by id?",
          options: ["document.getElementById()","document.query()","document.find()","document.select()"],
          a: 0
        },
        {
          q: "Which event fires when a user clicks?",
          options: ["click","hover","change","input"],
          a: 0
        },
        {
          q: "How to attach a click handler?",
          options: ["el.addEventListener('click', fn)","el.on('click', fn)","el.click(fn)","el.handle('click', fn)"],
          a: 0
        },
        {
          q: "What does event.preventDefault() do?",
          options: ["Stops default browser action","Stops propagation","Stops function","Prevents execution"],
          a: 0
        },
        {
          q: "Which property returns the text inside an element?",
          options: ["textContent","innerHTML","value","innerText (varies)"],
          a: 0
        }
      ]
    },

    "Python": {
      "Syntax": [
        {
          q: "How do you define a function in Python?",
          options: ["def func():","function func():","func def():","fn func():"],
          a: 0
        },
        {
          q: "Which symbol starts a comment?",
          options: ["#","//","/*","--"],
          a: 0
        },
        {
          q: "How to create a list?",
          options: ["[1,2,3]","{1,2,3}","(1,2,3)","<1,2,3>"],
          a: 0
        },
        {
          q: "Which keyword is used for loops?",
          options: ["for","loop","foreach","whileonly"],
          a: 0
        },
        {
          q: "How do you print in Python 3?",
          options: ["print('hi')","echo 'hi'","console.log('hi')","printf('hi')"],
          a: 0
        }
      ],
      "Data Types": [
        {
          q: "Which is an immutable type?",
          options: ["tuple","list","dict","set"],
          a: 0
        },
        {
          q: "Which type holds key:value pairs?",
          options: ["dict","list","tuple","set"],
          a: 0
        },
        {
          q: "Which converts to integer?",
          options: ["int('5')","toInt('5')","parseInt('5')","Integer('5')"],
          a: 0
        },
        {
          q: "Which checks membership?",
          options: ["in","contains","has","includes"],
          a: 0
        },
        {
          q: "Which is a boolean value?",
          options: ["True","true","TRUE","1"],
          a: 0
        }
      ]
    }
  };

  // App state
  let state = {
    subject: null,
    topic: null,
    questions: [],
    answers: [], // stores selected index or null
    current: 0
  };

  // DOM refs
  const subjectsEl = document.getElementById('subjects');
  const welcomeEl = document.getElementById('welcome');
  const quizEl = document.getElementById('quiz');
  const subjectNameEl = document.getElementById('subjectName');
  const topicNameEl = document.getElementById('topicName');
  const questionField = document.getElementById('questionField');
  const progressText = document.getElementById('progressText');
  const progressBar = document.getElementById('progressBar');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const resultEl = document.getElementById('result');
  const scoreHeading = document.getElementById('scoreHeading');
  const scoreText = document.getElementById('scoreText');
  const retryBtn = document.getElementById('retryBtn');
  const reviewBtn = document.getElementById('reviewBtn');
  const backToTopicsBtn = document.getElementById('backToTopicsBtn');
  const reviewEl = document.getElementById('review');
  const reviewList = document.getElementById('reviewList');
  const closeReviewBtn = document.getElementById('closeReviewBtn');

  // Render subjects and topics in sidebar
  function renderSidebar() {
    subjectsEl.innerHTML = '';
    Object.keys(data).forEach(sub => {
      const section = document.createElement('div');
      section.className = 'subject';

      const title = document.createElement('div');
      title.className = 'subject-title';
      title.textContent = sub;
      section.appendChild(title);

      const topicsWrap = document.createElement('div');
      topicsWrap.className = 'topics';

      Object.keys(data[sub]).forEach(topic => {
        const btn = document.createElement('button');
        btn.className = 'topic-btn';
        btn.textContent = topic;
        btn.addEventListener('click', () => startTopic(sub, topic));
        topicsWrap.appendChild(btn);
      });

      section.appendChild(topicsWrap);
      subjectsEl.appendChild(section);
    });
  }

  function startTopic(sub, topic) {
    state.subject = sub;
    state.topic = topic;
    state.questions = [...data[sub][topic]];
    state.answers = new Array(state.questions.length).fill(null);
    state.current = 0;

    subjectNameEl.textContent = sub;
    topicNameEl.textContent = topic;
    welcomeEl.classList.add('hidden');
    quizEl.classList.remove('hidden');

    resultEl.classList.add('hidden');
    reviewEl.classList.add('hidden');

    renderQuestion();
    updateControls();
  }

  function renderQuestion() {
    const qObj = state.questions[state.current];
    questionField.innerHTML = '';

    const legend = document.createElement('legend');
    legend.innerHTML = `<strong>${state.current + 1}.</strong> ${escapeHtml(qObj.q)}`;
    questionField.appendChild(legend);

    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'options';

    qObj.options.forEach((opt, i) => {
      const id = `q${state.current}_opt${i}`;
      const label = document.createElement('label');
      label.className = 'option';
      label.setAttribute('for', id);
      label.innerHTML = `
        <input type="radio" name="answer" id="${id}" value="${i}" ${state.answers[state.current] === i ? 'checked' : ''} />
        <span class="opt-text">${escapeHtml(opt)}</span>
      `;
      optionsWrap.appendChild(label);
    });

    questionField.appendChild(optionsWrap);

    // progress
    progressText.textContent = `Question ${state.current + 1} / ${state.questions.length}`;
    const pct = Math.round(((state.current) / state.questions.length) * 100);
    progressBar.style.width = pct + '%';
  }

  // Utility to prevent XSS in injected text
  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }

  // Save answer when user selects
  questionField.addEventListener('change', (e) => {
    if (e.target.name === 'answer') {
      state.answers[state.current] = Number(e.target.value);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (state.current > 0) {
      state.current--;
      renderQuestion();
      updateControls();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (state.current < state.questions.length - 1) {
      state.current++;
      renderQuestion();
      updateControls();
    }
  });

  submitBtn.addEventListener('click', () => {
    // Ensure user answered all before submit
    if (state.answers.some(a => a === null)) {
      if (!confirm('You have unanswered questions. Submit anyway?')) return;
    }
    showResult();
  });

  retryBtn.addEventListener('click', () => {
    startTopic(state.subject, state.topic);
  });

  backToTopicsBtn.addEventListener('click', () => {
    resetToTopics();
  });

  reviewBtn.addEventListener('click', () => {
    showReview();
  });

  closeReviewBtn.addEventListener('click', () => {
    reviewEl.classList.add('hidden');
    resultEl.classList.remove('hidden');
  });

  function updateControls() {
    prevBtn.disabled = state.current === 0;
    nextBtn.disabled = state.current >= state.questions.length - 1;

    // show submit only on last question
    if (state.current === state.questions.length - 1) {
      nextBtn.classList.add('hidden');
      submitBtn.classList.remove('hidden');
    } else {
      nextBtn.classList.remove('hidden');
      submitBtn.classList.add('hidden');
    }
  }

  function showResult() {
    // compute score
    let score = 0;
    const total = state.questions.length;
    for (let i = 0; i < total; i++) {
      if (state.answers[i] === state.questions[i].a) score++;
    }

    quizEl.querySelector('.question-form').classList.add('hidden');
    resultEl.classList.remove('hidden');

    scoreHeading.textContent = `You scored ${score} / ${total}`;
    const pct = Math.round((score / total) * 100);
    scoreText.textContent = `${pct}% — ${score} correct out of ${total}.`;
  }

  function showReview() {
    reviewList.innerHTML = '';
    state.questions.forEach((q, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'review-item';
      const chosen = state.answers[i];
      const correct = q.a;

      wrap.innerHTML = `
        <div class="qrow"><strong>${i+1}.</strong> ${escapeHtml(q.q)}</div>
        <div class="ans">
          <div class="ans-user">${chosen === null ? '<em>No answer</em>' : 'Your: ' + escapeHtml(q.options[chosen])}</div>
          <div class="ans-correct">Correct: ${escapeHtml(q.options[correct])}</div>
        </div>
      `;

      wrap.classList.add(chosen === correct ? 'correct' : 'incorrect');
      reviewList.appendChild(wrap);
    });

    resultEl.classList.add('hidden');
    reviewEl.classList.remove('hidden');
  }

  function resetToTopics() {
    welcomeEl.classList.remove('hidden');
    quizEl.classList.add('hidden');
    state = { subject: null, topic: null, questions: [], answers: [], current: 0 };
    quizEl.querySelector('.question-form').classList.remove('hidden');
  }

  // Initialize
  renderSidebar();