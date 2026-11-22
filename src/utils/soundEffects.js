/**
 * Módulo de Efeitos Sonoros Sintetizados (Web Audio API) - EchoQuiz Sustentável
 * Funciona 100% offline, sem necessidade de arquivos externos (.mp3/.wav),
 * ideal para execução local em sala de aula.
 */

let audioCtx = null;
let isMuted = false;

/**
 * Inicializa ou retoma o contexto de áudio do navegador de forma segura.
 * Navegadores exigem interação do usuário (clique) antes de liberar o som.
 */
function getAudioContext() {
  try {
    if (!audioCtx) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  } catch (error) {
    console.warn('Áudio não suportado neste navegador:', error);
    return null;
  }
}

/**
 * Função auxiliar para tocar uma nota musical com envelope suave (sem estalos).
 */
function playTone({
  frequency,
  type = 'sine',
  startTime = 0,
  duration = 0.2,
  volume = 0.25,
  slideTo = null,
}) {
  const ctx = getAudioContext();
  if (!ctx || isMuted) return;

  try {
    const now = ctx.currentTime + startTime;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);

    if (slideTo) {
      oscillator.frequency.exponentialRampToValueAtTime(
        slideTo,
        now + duration,
      );
    }

    // Envelope suave de ataque e decaimento para evitar cliques no alto-falante
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(volume, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  } catch (error) {
    console.warn('Erro ao reproduzir efeito sonoro:', error);
  }
}

/**
 * Alterna entre som ativado e mudo.
 * @returns {boolean} Novo estado de mudo (true = mudo, false = com som)
 */
export function toggleMute() {
  isMuted = !isMuted;
  return isMuted;
}

/**
 * Retorna se o áudio está silenciado no momento.
 */
export function isSoundMuted() {
  return isMuted;
}

/**
 * 1. Clique suave ao selecionar uma alternativa ou navegar entre telas.
 */
export function playClick() {
  playTone({ frequency: 520, type: 'sine', duration: 0.08, volume: 0.15 });
}

/**
 * 2. Som alegre de acerto (arpejo ascendente vibrante).
 * Chamar quando a equipe acertar a questão.
 */
export function playCorrect() {
  playTone({
    frequency: 523.25,
    type: 'triangle',
    startTime: 0.0,
    duration: 0.16,
    volume: 0.28,
  }); // Dó5
  playTone({
    frequency: 659.25,
    type: 'triangle',
    startTime: 0.1,
    duration: 0.16,
    volume: 0.28,
  }); // Mi5
  playTone({
    frequency: 783.99,
    type: 'triangle',
    startTime: 0.2,
    duration: 0.35,
    volume: 0.32,
  }); // Sol5
}

/**
 * 3. Som gentil de erro (descendente suave, sem assustar as crianças).
 * Chamar quando a equipe errar a questão.
 */
export function playWrong() {
  playTone({
    frequency: 310,
    type: 'triangle',
    startTime: 0.0,
    duration: 0.22,
    volume: 0.25,
    slideTo: 270,
  });
  playTone({
    frequency: 245,
    type: 'triangle',
    startTime: 0.2,
    duration: 0.35,
    volume: 0.25,
    slideTo: 210,
  });
}

/**
 * 4. Som de transição ao clicar em "Passar a Vez".
 */
export function playPass() {
  playTone({
    frequency: 380,
    type: 'sine',
    startTime: 0.0,
    duration: 0.22,
    volume: 0.22,
    slideTo: 620,
  });
}

/**
 * 5. Bipe do cronômetro (ideal para chamar nos últimos 5 segundos da rodada).
 * @param {boolean} urgent - Se true (ex: <= 3 segundos), toca mais agudo.
 */
export function playTick(urgent = false) {
  playTone({
    frequency: urgent ? 880 : 660,
    type: 'sine',
    duration: 0.07,
    volume: urgent ? 0.24 : 0.16,
  });
}

/**
 * 6. Alarme duplo quando o tempo de 30 segundos esgota.
 */
export function playTimeUp() {
  playTone({
    frequency: 440,
    type: 'triangle',
    startTime: 0.0,
    duration: 0.18,
    volume: 0.28,
  });
  playTone({
    frequency: 349.23,
    type: 'triangle',
    startTime: 0.22,
    duration: 0.35,
    volume: 0.28,
  });
}

/**
 * 7. Fanfarra festiva de vitória para a tela final do Pódio!
 */
export function playPodium() {
  const notes = [
    { freq: 523.25, time: 0.0, dur: 0.15 }, // Dó5
    { freq: 659.25, time: 0.14, dur: 0.15 }, // Mi5
    { freq: 783.99, time: 0.28, dur: 0.15 }, // Sol5
    { freq: 1046.5, time: 0.44, dur: 0.5 }, // Dó6
    { freq: 783.99, time: 0.62, dur: 0.16 }, // Sol5
    { freq: 1046.5, time: 0.8, dur: 0.65 }, // Dó6
  ];

  notes.forEach(note => {
    playTone({
      frequency: note.freq,
      type: 'triangle',
      startTime: note.time,
      duration: note.dur,
      volume: 0.3,
    });
  });
}
