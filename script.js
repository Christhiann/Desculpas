const btnNao   = document.getElementById('btn-nao');
    const btnSim   = document.getElementById('btn-sim');
    const question = document.getElementById('question');
    const emoji    = document.getElementById('emoji');
    const counter  = document.getElementById('counter');

    const phases = [
      { q: "Você me perdoa?",                       e: "😬" },
      { q: "Tem certeza? 🥺",                        e: "😟" },
      { q: "Pensa bem...",                           e: "🤔" },
      { q: "Uma outra chance? Só uma?",              e: "🙏" },
      { q: "Última chance de mudar de ideia.",       e: "😮" },
      { q: "Olha, tô implorando aqui...",            e: "😩" },
      { q: "Sério mesmo? Não?",                      e: "😳" },
      { q: "Ok... isso tá doendo.",                  e: "💔" },
      { q: "Você tá de brincadeira, né?",            e: "😅" },
      { q: "Tá bom, vou aceitar. Mas e agora?",      e: "😐" },
      { q: "...me perdoa?",                          e: "😶" },
    ];

    let step = 0;

    btnNao.addEventListener('click', () => {
      step = (step + 1) % phases.length;

      question.style.opacity = '0';
      setTimeout(() => {
        question.textContent = phases[step].q;
        emoji.textContent    = phases[step].e;
        question.style.opacity = '1';
      }, 150);

      btnNao.classList.remove('shake');
      void btnNao.offsetWidth;
      btnNao.classList.add('shake');

     
    });

    btnSim.addEventListener('click', () => {
      document.getElementById('main').style.display = 'none';
      btnNao.style.display = 'none';

      const s = document.getElementById('success');
      s.style.display = 'flex';
      s.style.flexDirection = 'column';
      s.style.alignItems = 'center';
      s.style.animation = 'up 0.5s ease both';

      launchConfetti();


    });

    function launchConfetti() {
      const colors = ['#1a1a1a','#888','#ccc','#ddd','#555'];
      for (let i = 0; i < 60; i++) {
        setTimeout(() => {
          const el = document.createElement('div');
          el.className = 'confetti-piece';
          el.style.left = (5 + Math.random() * 90) + 'vw';
          el.style.top = '-10px';
          el.style.background = colors[Math.floor(Math.random() * colors.length)];
          el.style.animationDuration = (1.5 + Math.random() * 2) + 's';
          el.style.animationDelay = (Math.random() * 0.5) + 's';
          document.body.appendChild(el);
          setTimeout(() => el.remove(), 4000);
        }, i * 30);
      }
    }