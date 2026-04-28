/**
 * PRAIA CONSCIENTE – script.js
 * Projeto de Extensão | UNINASSAU Olinda | 2026
 * Autor: Vitor Beltrão de Castro Matias
 * Funcionalidades: Nav mobile, Quiz interativo, Scroll animations, Header scroll
 */

'use strict';

/* ==========================================================================
   1. NAVEGAÇÃO MOBILE (HAMBURGUER)
   ========================================================================== */
(function initNav() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  // Abre/fecha menu
  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen.toString());
    toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    // Bloqueia scroll do body enquanto menu estiver aberto
    document.body.classList.toggle('menu-open', isOpen);
  });

  // Fecha ao clicar em link
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
      document.body.classList.remove('menu-open');
    });
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      toggle.focus();
    }
  });
})();


/* ==========================================================================
   2. HEADER COM SOMBRA NO SCROLL
   ========================================================================== */
(function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', function () {
    const current = window.scrollY;
    if (current > 80) {
      header.style.boxShadow = '0 4px 24px rgba(10, 74, 92, 0.3)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, { passive: true });
})();


/* ==========================================================================
   3. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
(function initScrollAnimations() {
  // Adiciona classe fade-in em elementos animáveis
  const targets = document.querySelectorAll(
    '.card, .tip, .stat, .legend-item, .map-wrapper, .engage-grid'
  );

  targets.forEach(function (el) {
    el.classList.add('fade-in');
  });

  if (!window.IntersectionObserver) {
    // Fallback: mostra tudo sem animação
    targets.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(function (el) { observer.observe(el); });
})();


/* ==========================================================================
   4. QUIZ INTERATIVO
   ========================================================================== */
(function initQuiz() {

  /* --- Banco de perguntas --- */
  var perguntas = [
    {
      texto: 'Quanto tempo uma garrafa PET leva para se degradar completamente no ambiente marinho?',
      opcoes: [
        'Cerca de 10 anos',
        'Cerca de 50 anos',
        'Até 450 anos',
        'Apenas 1 ano'
      ],
      correta: 2,
      explicacao: '✅ Correto! Uma garrafa PET pode levar até 450 anos para se degradar. Antes disso, ela se fragmenta em microplásticos que contaminam toda a cadeia alimentar marinha.'
    },
    {
      texto: 'Qual destes itens é um dos mais encontrados em praias brasileiras e contém mais de 4.000 substâncias tóxicas?',
      opcoes: [
        'Cascas de coco',
        'Bitucas de cigarro',
        'Conchas de mariscos',
        'Pedaços de madeira'
      ],
      correta: 1,
      explicacao: '✅ Correto! Bitucas de cigarro são o item descartável mais encontrado em praias do mundo. O filtro libera metais pesados e contamina a areia e a água.'
    },
    {
      texto: 'Em períodos de alta temporada, quanto pode aumentar a geração de resíduos na orla de Olinda?',
      opcoes: [
        '10%',
        '25%',
        '40%',
        '100%'
      ],
      correta: 2,
      explicacao: '✅ Exato! Segundo a Secretaria de Meio Ambiente de Olinda, a geração de resíduos na orla pode aumentar em até 40% durante a alta temporada turística.'
    },
    {
      texto: 'O que são microplásticos?',
      opcoes: [
        'Plásticos pequenos usados na fabricação de brinquedos',
        'Fragmentos minúsculos originados da degradação de plásticos maiores',
        'Tipo de plástico biodegradável',
        'Embalagens recicláveis de pequeno porte'
      ],
      correta: 1,
      explicacao: '✅ Certo! Microplásticos são fragmentos com menos de 5mm resultantes da degradação de plásticos maiores. Eles entram na cadeia alimentar e já foram encontrados até em organismos humanos.'
    },
    {
      texto: 'Se você não encontrar uma lixeira na praia, o que é mais correto fazer?',
      opcoes: [
        'Enterrar o lixo na areia',
        'Jogar longe da área de banho',
        'Guardar na bolsa e descartar ao sair',
        'Deixar discretamente sob as pedras'
      ],
      correta: 2,
      explicacao: '✅ Correto! Guardar o lixo e descartar corretamente ao sair é sempre a melhor opção. Lixo enterrado ou jogado fora migra com as marés e acaba no mar de qualquer jeito.'
    }
  ];

  /* --- Elementos do DOM --- */
  var screenStart    = document.getElementById('quizStart');
  var screenGame     = document.getElementById('quizGame');
  var screenResult   = document.getElementById('quizResult');
  var startBtn       = document.getElementById('startQuizBtn');
  var nextBtn        = document.getElementById('nextQuizBtn');
  var restartBtn     = document.getElementById('restartQuizBtn');
  var questionEl     = document.getElementById('quizQuestion');
  var optionsEl      = document.getElementById('quizOptions');
  var feedbackEl     = document.getElementById('quizFeedback');
  var progressFill   = document.getElementById('quizProgressFill');
  var progressText   = document.getElementById('quizProgressText');
  var resultEmoji    = document.getElementById('resultEmoji');
  var resultTitle    = document.getElementById('resultTitle');
  var resultScore    = document.getElementById('resultScore');
  var resultMsg      = document.getElementById('resultMsg');

  if (!startBtn) return; // Quiz não encontrado na página

  var indiceAtual = 0;
  var pontuacao   = 0;
  var respondida  = false;

  /* --- Funções auxiliares --- */
  function mostrarTela(tela) {
    [screenStart, screenGame, screenResult].forEach(function (t) {
      t.classList.add('quiz-hidden');
    });
    tela.classList.remove('quiz-hidden');
  }

  function renderizarPergunta() {
    var pergunta = perguntas[indiceAtual];
    respondida = false;

    // Progresso
    var pct = (indiceAtual / perguntas.length) * 100;
    progressFill.style.width = pct + '%';
    progressText.textContent = 'Pergunta ' + (indiceAtual + 1) + ' de ' + perguntas.length;

    // Pergunta
    questionEl.textContent = pergunta.texto;

    // Limpa opções e feedback
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    feedbackEl.className = 'quiz-feedback';
    nextBtn.style.display = 'none';

    // Letras das opções
    var letras = ['A', 'B', 'C', 'D'];

    pergunta.opcoes.forEach(function (opcao, i) {
      var btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.setAttribute('type', 'button');
      btn.innerHTML =
        '<span class="option-letter" aria-hidden="true">' + letras[i] + '</span>' +
        '<span>' + opcao + '</span>';

      btn.addEventListener('click', function () {
        if (respondida) return;
        responder(i, btn);
      });

      optionsEl.appendChild(btn);
    });
  }

  function responder(indiceEscolhido, btnClicado) {
    respondida = true;
    var pergunta = perguntas[indiceAtual];
    var correta  = pergunta.correta;
    var acertou  = indiceEscolhido === correta;

    // Desabilita todos os botões
    optionsEl.querySelectorAll('.quiz-option').forEach(function (btn, i) {
      btn.disabled = true;
      if (i === correta)         btn.classList.add('correct');
      if (i === indiceEscolhido && !acertou) btn.classList.add('incorrect');
    });

    // Feedback
    if (acertou) {
      pontuacao++;
      feedbackEl.className = 'quiz-feedback correct';
      feedbackEl.textContent = pergunta.explicacao;
    } else {
      feedbackEl.className = 'quiz-feedback incorrect';
      feedbackEl.textContent = '❌ Não foi dessa vez. ' + pergunta.explicacao;
    }

    nextBtn.style.display = 'block';
    nextBtn.focus();
  }

  function mostrarResultado() {
    progressFill.style.width = '100%';
    mostrarTela(screenResult);

    var total = perguntas.length;
    var pct   = Math.round((pontuacao / total) * 100);

    resultScore.textContent = pontuacao + ' de ' + total + ' acertos (' + pct + '%)';

    if (pct === 100) {
      resultEmoji.textContent = '🏆';
      resultTitle.textContent = 'Incrível! Você é um guardião da praia!';
      resultMsg.textContent   = 'Parabéns! Você acertou tudo. Compartilhe este guia com amigos e ajude a multiplicar a conscientização em Casa Caiada!';
    } else if (pct >= 60) {
      resultEmoji.textContent = '🌊';
      resultTitle.textContent = 'Muito bem! Você está no caminho certo.';
      resultMsg.textContent   = 'Bom resultado! Continue aprendendo e praticando as dicas do guia. Juntos fazemos a diferença na nossa praia!';
    } else {
      resultEmoji.textContent = '🐚';
      resultTitle.textContent = 'Continue aprendendo!';
      resultMsg.textContent   = 'Não desanime! Reveja as informações do guia e tente novamente. Cada coisa que aprendemos nos ajuda a cuidar melhor do nosso mar.';
    }
  }

  function reiniciarQuiz() {
    indiceAtual = 0;
    pontuacao   = 0;
    respondida  = false;
    mostrarTela(screenGame);
    renderizarPergunta();
  }

  /* --- Eventos --- */
  startBtn.addEventListener('click', function () {
    mostrarTela(screenGame);
    renderizarPergunta();
    questionEl.focus();
  });

  nextBtn.addEventListener('click', function () {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
      renderizarPergunta();
      questionEl.focus();
    } else {
      mostrarResultado();
    }
  });

  restartBtn.addEventListener('click', function () {
    reiniciarQuiz();
  });

})();


/* ==========================================================================
   5. SMOOTH SCROLL PARA LINKS ÂNCORA (FALLBACK EXTRA)
   ========================================================================== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href').substring(1);
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = document.querySelector('.site-header')
        ? document.querySelector('.site-header').offsetHeight
        : 64;

      var top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top: top, behavior: 'smooth' });

      // Foco acessível no destino
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();


/* ==========================================================================
   6. INDICADOR DE LINK ATIVO NA NAV
   ========================================================================== */
(function initActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  var header = document.querySelector('.site-header');
  var offset = header ? header.offsetHeight + 20 : 84;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.removeAttribute('aria-current');
          link.style.color = '';
        });
        var activeLink = document.querySelector(
          '.nav-menu a[href="#' + entry.target.id + '"]'
        );
        if (activeLink) {
          activeLink.setAttribute('aria-current', 'true');
        }
      }
    });
  }, {
    rootMargin: '-' + offset + 'px 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(function (section) { observer.observe(section); });
})();


/* ==========================================================================
   7. MAPA INTERATIVO LEAFLET – Pontos de coleta em Casa Caiada
   ========================================================================== */
(function initMap() {
  var mapEl = document.getElementById('leaflet-map');
  if (!mapEl) return;

  // Aguarda Leaflet estar disponível (carregado via <script> antes deste arquivo)
  function esperarLeaflet(tentativas) {
    if (typeof L !== 'undefined') {
      // Constrói após o evento load para garantir que o container tem dimensões
      if (document.readyState === 'complete') {
        construirMapa();
      } else {
        window.addEventListener('load', construirMapa);
      }
    } else if (tentativas > 0) {
      setTimeout(function () { esperarLeaflet(tentativas - 1); }, 100);
    } else {
      mapEl.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:center;' +
        'height:100%;color:#666;font-size:0.9rem;flex-direction:column;gap:8px;">' +
        '<span style="font-size:2rem;">🗺️</span>' +
        '<span>Conecte-se à internet para carregar o mapa interativo.</span>' +
        '</div>';
    }
  }

  function construirMapa() {
    // Centro da Praia de Casa Caiada, Olinda-PE
    var center = [-8.0028, -34.8432];

    var map = L.map('leaflet-map', {
      center: center,
      zoom: 16,
      scrollWheelZoom: false,   // Evita zoom acidental ao rolar a página
      preferCanvas: false
    });

    // Tiles OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    // ── Função para criar ícone customizado de lixeira ──
    function criarIcone(tipo) {
      var cores = {
        principal: '#e05c2a',
        seletiva:  '#1a8c4e',
        apoio:     '#d4a017'
      };
      var bg = cores[tipo] || cores.seletiva;

      return L.divIcon({
        className: '',
        html:
          '<div style="' +
            'background:' + bg + ';' +
            'border:3px solid white;' +
            'border-radius:50% 50% 50% 0;' +
            'width:36px;height:36px;' +
            'transform:rotate(-45deg);' +
            'box-shadow:0 3px 12px rgba(0,0,0,0.35);' +
            'display:flex;align-items:center;justify-content:center;' +
          '">' +
            '<span style="transform:rotate(45deg);font-size:17px;line-height:1;">🗑️</span>' +
          '</div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -38]
      });
    }

    // ── Pontos de coleta – edite lat/lng conforme levantamento de campo ──
    var pontos = [
      {
        lat: -8.0012, lng: -34.8448,
        tipo: 'principal',
        nome: '🔴 Posto dos Bombeiros',
        desc: 'Ponto de referência do projeto. Lixeiras comuns e ponto de ação comunitária.',
        tag: 'red', tagLabel: 'Ponto principal'
      },
      {
        lat: -8.0022, lng: -34.8435,
        tipo: 'seletiva',
        nome: '🟢 Quiosque Central',
        desc: 'Lixeiras de coleta seletiva separadas por tipo de resíduo (papel, plástico, vidro, metal).',
        tag: 'green', tagLabel: 'Coleta seletiva'
      },
      {
        lat: -8.0035, lng: -34.8418,
        tipo: 'seletiva',
        nome: '🟢 Praça de Alimentação',
        desc: 'Lixeiras no calçadão próximas à área de alimentação. Boa cobertura para descarte de embalagens.',
        tag: 'green', tagLabel: 'Coleta seletiva'
      },
      {
        lat: -8.0028, lng: -34.8445,
        tipo: 'apoio',
        nome: '🟡 Porta-bitucas – Calçadão Norte',
        desc: 'Coletores de bitucas de cigarro instalados ao longo do calçadão. Evite jogar na areia.',
        tag: 'yellow', tagLabel: 'Ponto de apoio'
      },
      {
        lat: -8.0042, lng: -34.8425,
        tipo: 'apoio',
        nome: '🟡 Coleta Seletiva – Calçadão Sul',
        desc: 'Conjunto de lixeiras para descarte seletivo na orla sul de Casa Caiada.',
        tag: 'yellow', tagLabel: 'Ponto de apoio'
      }
    ];

    pontos.forEach(function (p) {
      var marker = L.marker([p.lat, p.lng], { icon: criarIcone(p.tipo) });
      marker.addTo(map).bindPopup(
        '<div class="popup-title">' + p.nome + '</div>' +
        '<p class="popup-desc">' + p.desc + '</p>' +
        '<span class="popup-tag ' + p.tag + '">' + p.tagLabel + '</span>',
        { maxWidth: 240 }
      );
    });

    // ── Garante que os tiles renderizam corretamente ──
    // Estratégia em camadas: whenReady + timeouts escalonados + IntersectionObserver
    map.whenReady(function () {
      setTimeout(function () { map.invalidateSize(true); }, 50);
      setTimeout(function () { map.invalidateSize(true); }, 300);
      setTimeout(function () { map.invalidateSize(true); }, 800);
    });

    // Quando o usuário scrollar até o mapa
    if (window.IntersectionObserver) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            map.invalidateSize(true);
            setTimeout(function () { map.invalidateSize(true); }, 200);
            obs.disconnect();
          }
        });
      }, { threshold: 0.05 });
      obs.observe(mapEl);
    }

    // Ao redimensionar a janela
    window.addEventListener('resize', function () {
      map.invalidateSize(true);
    }, { passive: true });
  }

  // Inicia tentativas (Leaflet pode estar sendo carregado de CDN)
  esperarLeaflet(30);
})();
