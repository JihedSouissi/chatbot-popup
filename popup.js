// Minimal popup JS (port of React logic)
(function () {
  const nowTime = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const state = {
    open: true,
    messages: [
      { id: 1, from: 'user', text: 'Minimum text check, Hide check icon', time: nowTime(), read: false },
      { id: 2, from: 'bot', text: 'Rapidly build stunning Web Apps with Frest 🚀\nDeveloper friendly, Highly customizable & Carefully crafted HTML Admin Dashboard Template.', time: nowTime(), read: true },
      { id: 3, from: 'user', text: 'More no. of lines text and showing complete list of features like time stamp + check icon READ', time: nowTime(), read: false },
      { id: 4, from: 'bot', text: 'Rapidly build stunning Web Apps with Frest 🚀\nDeveloper friendly, Highly customizable & Carefully crafted HTML Admin Dashboard Template.', time: nowTime(), read: true }
    ]
  };

  // element refs
  const chatPopup = document.querySelector('.chat-popup');
  const chatMinimized = document.querySelector('.chat-minimized');
  const chatBody = document.querySelector('.chat-body');
  const inputEl = document.querySelector('.chat-input input');
  const sendBtn = document.querySelector('.send-btn');
  const minBtn = document.querySelector('.min-btn');

  function renderMessages() {
    chatBody.innerHTML = '';
    state.messages.forEach(m => {
      const msg = document.createElement('div');
      msg.className = `message ${m.from === 'bot' ? 'bot' : 'user'}`;

      if (m.from === 'bot') {
        const avatarWrap = document.createElement('div');
        avatarWrap.className = 'avatar-wrap';
        const img = document.createElement('img');
        img.src = 'public/images/image (6).png';
        img.alt = 'bot';
        avatarWrap.appendChild(img);
        msg.appendChild(avatarWrap);
      }

      const bubbleWrap = document.createElement('div');
      bubbleWrap.className = 'bubble-wrap';

      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.textContent = m.text;

      if (m.from === 'bot') {
        const actions = document.createElement('div');
        actions.className = 'bubble-actions';

        const btn1 = document.createElement('button');
        btn1.className = 'action';
        btn1.title = 'reply';
        const b1img = document.createElement('img');
        b1img.src = 'public/images/reply.png';
        b1img.alt = 'reply';
        btn1.appendChild(b1img);

        const btn2 = document.createElement('button');
        btn2.className = 'action';
        btn2.title = 'like';
        const b2img = document.createElement('img');
        b2img.src = 'public/images/social.png';
        b2img.alt = 'like';
        btn2.appendChild(b2img);

        const btn3 = document.createElement('button');
        btn3.className = 'action';
        btn3.title = 'dislike';
        const b3img = document.createElement('img');
        b3img.src = 'public/images/social (1).png';
        b3img.alt = 'dislike';
        btn3.appendChild(b3img);

        actions.appendChild(btn1);
        actions.appendChild(btn2);
        actions.appendChild(btn3);

        bubble.style.position = 'relative';
        bubble.appendChild(actions);
      }

      const meta = document.createElement('div');
      meta.className = 'meta';
      const time = document.createElement('span');
      time.className = 'time';
      time.textContent = m.time;
      meta.appendChild(time);
      if (m.read) {
        const check = document.createElement('span');
        check.className = 'check';
        check.textContent = '✓';
        meta.appendChild(check);
      }

      bubbleWrap.appendChild(bubble);
      bubbleWrap.appendChild(meta);
      msg.appendChild(bubbleWrap);
      chatBody.appendChild(msg);
    });

    // add a sentinel to scroll to
    const sentinel = document.createElement('div');
    sentinel.id = 'chat-bottom';
    chatBody.appendChild(sentinel);
    sentinel.scrollIntoView({ behavior: 'smooth' });
  }

  function send() {
    const text = inputEl.value.trim();
    if (!text) return;
    const m = { id: Date.now(), from: 'user', text, time: nowTime(), read: false };
    state.messages.push(m);
    inputEl.value = '';
    renderMessages();

    // fake bot response
    setTimeout(() => {
      state.messages.push({ id: Date.now()+1, from: 'bot', text: 'Thanks! I got that.', time: nowTime(), read: true });
      renderMessages();
    }, 800);
  }

  // initial render
  renderMessages();

  // events
  sendBtn.addEventListener('click', send);
  inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

  minBtn.addEventListener('click', () => {
    chatPopup.style.display = 'none';
    chatMinimized.style.display = 'flex';
  });

  chatMinimized.addEventListener('click', () => {
    chatPopup.style.display = 'flex';
    chatMinimized.style.display = 'none';
  });
})();