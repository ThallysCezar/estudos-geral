/* ==================== QUIZ, FLASHCARD & GAMIFICATION ENGINE ==================== */
(function() {
  // A explicacao vem de um atributo em texto puro: escapa e so aceita `codigo`.
  function explicacao(el) {
    return (el.getAttribute('data-rationale') || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function getLevels(xp) {
    if (xp >= 2000) return { title: '🏆 Arquiteto Master', next: 2500, min: 2000 };
    if (xp >= 1200) return { title: '⚡ Engenheiro Sênior', next: 2000, min: 1200 };
    if (xp >= 600)  return { title: '🚀 Desenvolvedor Pleno', next: 1200, min: 600 };
    if (xp >= 200)  return { title: '🌱 Praticante Dedicado', next: 600, min: 200 };
    return { title: '🎯 Iniciante na Trilha', next: 200, min: 0 };
  }

  function calculateTotalXP() {
    var count = 0;
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf('pratica.ex.') === 0) {
        if (localStorage.getItem(key) === 'correct') {
          count++;
        }
      }
    }
    return count * 50;
  }

  function updateXpDisplay() {
    var meter = document.querySelector('.meter');
    if (!meter) return;

    var totalXp = calculateTotalXP();
    var lvl = getLevels(totalXp);
    var range = lvl.next - lvl.min;
    var progress = Math.min(100, Math.max(0, Math.round(((totalXp - lvl.min) / range) * 100)));

    var box = meter.querySelector('.xp-meter-box');
    if (!box) {
      box = document.createElement('div');
      box.className = 'xp-meter-box';
      meter.appendChild(box);
    }

    box.innerHTML = 
      '<div class="xpm-row">' +
        '<span class="xpm-lvl">' + lvl.title + '</span>' +
        '<span class="xpm-pts">⭐ ' + totalXp + ' XP</span>' +
      '</div>' +
      '<div class="xpm-bar">' +
        '<div class="xpm-fill" style="width:' + progress + '%"></div>' +
      '</div>';
  }

  /* ---------- Revisao espacada ----------
   * Cada exercicio respondido volta depois de 1, 3, 7, 21 e 60 dias.
   * Errou: volta para o comeco da escada. A tela inicial mostra a fila do dia.
   * Registro: { idDoExercicio: { u: pagina#topico, t: titulo, n: degrau, p: quando volta } } */
  var REV_KEY = 'site.revisao.v1';
  var DEGRAUS = [1, 3, 7, 21, 60];

  function lerObj(k) {
    try { var v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
  }
  function gravarObj(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function topicoDe(el) {
    var art = el.closest('article.topic');
    if (!art || !art.id) return null;
    var h3 = art.querySelector('h3');
    return {
      url: location.pathname.split('/').slice(-2).join('/') + '#' + art.id,
      t: h3 ? h3.textContent.replace(/\s+/g, ' ').trim() : art.id
    };
  }
  /* A volta cai no comeco do dia, para a fila nao depender da hora em que voce estudou. */
  function daquiA(dias) {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + dias);
    return d.getTime();
  }
  function agendar(exId, el, degrau) {
    var top = topicoDe(el);
    if (!top) return;
    var r = lerObj(REV_KEY);
    var n = Math.max(0, Math.min(degrau, DEGRAUS.length - 1));
    r[exId] = { u: top.url, t: top.t, n: n, p: daquiA(DEGRAUS[n]) };
    gravarObj(REV_KEY, r);
  }
  function linkProximaRevisao() {
    var r = lerObj(REV_KEY), agora = Date.now();
    var ids = Object.keys(r).filter(function(id) { return r[id].p <= agora && r[id].u; })
      .sort(function(a, b) { return r[a].p - r[b].p; });
    var a = document.createElement('a');
    a.className = 'te-proxima';
    a.style.cssText = 'display:inline-block;margin-top:12px;color:var(--cyan,#8be9fd)';
    if (ids.length) {
      var u = r[ids[0]].u.split('#');
      a.href = '../' + u[0] + '?revisar=' + encodeURIComponent(ids[0]) + '#' + u[1];
      a.textContent = 'Próxima revisão: ' + r[ids[0]].t;
    } else {
      a.href = '../index.html';
      a.textContent = 'Revisões de hoje concluídas. Voltar ao início';
    }
    return a;
  }

  function initQuizEngine() {
    var agenda = lerObj(REV_KEY);
    var emRevisao = new URLSearchParams(location.search).get('revisar');
    // 1. Quizzes padrão (.quiz-card)
    var quizzes = document.querySelectorAll('.quiz-card');
    quizzes.forEach(function(card) {
      var quizId = card.getAttribute('data-quiz-id');
      var opts = card.querySelectorAll('.qc-opt');
      var feedback = card.querySelector('.qc-feedback');
      var statusEl = card.querySelector('.qc-status');

      if (quizId) {
        var saved = localStorage.getItem('pratica.quiz.' + quizId);
        if (saved && statusEl) {
          statusEl.textContent = saved === 'correct' ? '✓ Resolvido' : '⚠️ Tentado';
          statusEl.style.color = saved === 'correct' ? 'var(--teal)' : 'var(--orange)';
        }
      }

      opts.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var isCorrect = btn.getAttribute('data-correct') === 'true';
          var explanation = btn.getAttribute('data-feedback') || '';

          if (isCorrect) {
            opts.forEach(function(b) {
              b.disabled = true;
              if (b.getAttribute('data-correct') === 'true') {
                b.classList.add('correct');
              }
            });
            btn.classList.add('correct');
            if (feedback) {
              feedback.className = 'qc-feedback show ok';
              feedback.innerHTML = '<strong>Correto! ✓</strong> ' + explanation;
            }
            if (quizId) localStorage.setItem('pratica.quiz.' + quizId, 'correct');
            if (statusEl) {
              statusEl.textContent = '✓ Resolvido';
              statusEl.style.color = 'var(--teal)';
            }
          } else {
            btn.classList.add('wrong');
            btn.disabled = true;
            if (feedback) {
              feedback.className = 'qc-feedback show err';
              feedback.innerHTML = '<strong>Incorreto ✗</strong> ' + explanation;
            }
            if (quizId) localStorage.setItem('pratica.quiz.' + quizId, 'wrong');
            if (statusEl) {
              statusEl.textContent = 'Tentar novamente ⚠️';
              statusEl.style.color = 'var(--orange)';
            }
          }
        });
      });
    });

    // 2. Topico Exercício Integrado (.topico-exercicio) com Gamificação e Restauração de Estado
    var topicoExercicios = document.querySelectorAll('.topico-exercicio');
    var agendaMudou = false;
    topicoExercicios.forEach(function(ex) {
      var exId = ex.getAttribute('data-exercise-id');
      var errouAgora = false;
      var opts = ex.querySelectorAll('.te-opt');
      var feedback = ex.querySelector('.te-feedback');
      var statusEl = ex.querySelector('.te-status');
      var xpBadge = ex.querySelector('.te-xp-badge');

      if (exId) {
        var saved = localStorage.getItem('pratica.ex.' + exId);
        /* Respondido antes de existir a agenda: entra na fila de hoje. */
        if (saved && !agenda[exId]) {
          var topAntigo = topicoDe(ex);
          if (topAntigo) { agenda[exId] = { u: topAntigo.url, t: topAntigo.t, n: 0, p: daquiA(0) }; agendaMudou = true; }
        }
        var vencida = !!(saved && agenda[exId] && agenda[exId].p <= Date.now());
        if (vencida) {
          if (statusEl) {
            statusEl.textContent = 'Hora de revisar';
            statusEl.style.color = 'var(--gold)';
          }
        } else if (saved && saved === 'correct') {
          if (statusEl) {
            statusEl.textContent = '✓ Dominado (+50 XP)';
            statusEl.style.color = 'var(--teal)';
          }
          if (xpBadge) {
            xpBadge.style.background = 'var(--teal)';
            xpBadge.style.color = '#1e1f29';
          }
          opts.forEach(function(b) {
            b.disabled = true;
            if (b.getAttribute('data-correct') === 'true') {
              b.classList.add('correct');
              var rationale = explicacao(b);
              if (feedback) {
                feedback.className = 'te-feedback ok';
                feedback.innerHTML = '<strong>Correto!</strong> ' + rationale;
                feedback.hidden = false;
              }
            }
          });
        } else if (saved === 'wrong') {
          if (statusEl) {
            statusEl.textContent = '⚠️ Tentar Novamente';
            statusEl.style.color = 'var(--orange)';
          }
        }
      }

      opts.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var isCorrect = btn.getAttribute('data-correct') === 'true';
          var rationale = explicacao(btn);

          if (isCorrect) {
            opts.forEach(function(b) {
              b.disabled = true;
              if (b.getAttribute('data-correct') === 'true') {
                b.classList.add('correct');
              }
            });
            btn.classList.add('correct');
            if (feedback) {
              feedback.className = 'te-feedback ok';
              feedback.innerHTML = '<strong>Correto!</strong> ' + rationale;
              feedback.hidden = false;
            }
            if (exId) {
              /* So sobe de degrau quem acerta de primeira. */
              var antes = lerObj(REV_KEY)[exId];
              agendar(exId, ex, errouAgora || !antes ? 0 : antes.n + 1);
              localStorage.setItem('pratica.ex.' + exId, 'correct');
              if (feedback && emRevisao) feedback.appendChild(linkProximaRevisao());
            }
            if (statusEl) {
              statusEl.textContent = '✓ Dominado (+50 XP)';
              statusEl.style.color = 'var(--teal)';
            }
            if (xpBadge) {
              xpBadge.style.background = 'var(--teal)';
              xpBadge.style.color = '#1e1f29';
              xpBadge.style.transform = 'scale(1.15)';
              setTimeout(function() { xpBadge.style.transform = ''; }, 300);
            }
            updateXpDisplay();
          } else {
            btn.classList.add('wrong');
            btn.disabled = true;
            if (feedback) {
              feedback.className = 'te-feedback err';
              feedback.innerHTML = 
                '<strong>Incorreto</strong> ' + rationale +
                '<div class="te-err-help" style="margin-top:9px;padding-top:8px;border-top:1px solid rgba(255,85,85,0.25);font-size:0.83rem;color:var(--comment,#6272a4);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
                  '<span>Reflita sobre o ponto acima e tente outra alternativa.</span>' +
                  '<button type="button" class="te-reveal-ans" style="background:none;border:none;color:var(--cyan,#8be9fd);text-decoration:underline;cursor:pointer;font-size:0.83rem;padding:0;">💡 Ver gabarito comentado</button>' +
                '</div>';
              feedback.hidden = false;

              var revealBtn = feedback.querySelector('.te-reveal-ans');
              if (revealBtn) {
                revealBtn.addEventListener('click', function() {
                  opts.forEach(function(b) {
                    b.disabled = true;
                    if (b.getAttribute('data-correct') === 'true') {
                      b.classList.add('correct');
                      var cr = explicacao(b);
                      feedback.className = 'te-feedback ok';
                      feedback.innerHTML = '<strong>Gabarito Comentado 💡</strong> ' + cr;
                    }
                  });
                });
              }
            }
            errouAgora = true;
            if (exId) {
              agendar(exId, ex, 0);
              /* Errar numa revisao nao apaga o acerto que ja contava. */
              if (localStorage.getItem('pratica.ex.' + exId) !== 'correct') localStorage.setItem('pratica.ex.' + exId, 'wrong');
            }
            if (statusEl) {
              statusEl.textContent = 'Revisar Conceito ⚠️';
              statusEl.style.color = 'var(--rose)';
            }
          }
        });
      });
    });

    if (agendaMudou) gravarObj(REV_KEY, agenda);

    /* Chegou pela fila de revisao: vai direto ao exercicio, sem passar pela resposta no texto. */
    if (emRevisao) {
      var alvo = Array.prototype.filter.call(topicoExercicios, function(e) { return e.getAttribute('data-exercise-id') === emRevisao; })[0];
      if (alvo) setTimeout(function() { alvo.scrollIntoView({ block: 'center' }); }, 60);
    }

    /* Guarda o ultimo topico em que voce mexeu, para a tela inicial oferecer a volta. */
    document.addEventListener('click', function(e) {
      var alvoTopico = e.target.closest('article.topic button');
      var top = alvoTopico && !emRevisao && topicoDe(alvoTopico);
      if (top) gravarObj('site.ultimo-topico.v1', { url: top.url, t: top.t });
    });

    // 3. Flashcards com Delegação Global (.tf-card e .fc-card)
    document.addEventListener('click', function(e) {
      var tfCard = e.target.closest('.tf-card');
      if (tfCard) {
        tfCard.classList.toggle('flipped');
        return;
      }
      var fcCard = e.target.closest('.fc-card');
      if (fcCard) {
        fcCard.classList.toggle('flipped');
      }
    });

    // 4. Inicializa medidor de XP
    updateXpDisplay();

    // 5. Integração com botão Reset se existir
    var resetBtn = document.getElementById('reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function() {
        setTimeout(updateXpDisplay, 200);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuizEngine);
  } else {
    initQuizEngine();
  }
})();
