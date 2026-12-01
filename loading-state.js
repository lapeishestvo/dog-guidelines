const loadingTiming = { loaderDelay: 300, fadeInDuration: 150, fadeDuration: 200 };
const loadingScenarios = {
  fast: { delay: 150 },
  'just-after-loader': { delay: 350 },
  slow: { delay: 1800 },
  failure: { delay: 1800, fails: true }
};

function createLoadingState(host, { onChange, onReload, onResponse }) {
  const template = document.querySelector('#loadingStateTemplate');
  const overlay = template.content.firstElementChild.cloneNode(true);
  const spinner = overlay.querySelector('.aura-loader');
  const error = overlay.querySelector('.loading-error');
  const reloadButton = error.querySelector('button');
  overlay.style.setProperty('--loader-fade-in-duration', `${loadingTiming.fadeInDuration}ms`);
  overlay.style.setProperty('--loader-fade-duration', `${loadingTiming.fadeDuration}ms`);
  host.append(overlay);

  let phase = 'idle';
  let spinnerShownAt;
  let loaderTimer, requestTimer;
  const controller = {
    start,
    reset,
    get phase() { return phase; },
    get busy() { return phase === 'pending' || phase === 'loading' || phase === 'fading'; },
    get failed() { return phase === 'error'; }
  };

  function setPhase(nextPhase) {
    const previousPhase = phase;
    phase = nextPhase;
    const showSpinner = phase === 'loading' || phase === 'fading';
    if (phase === 'loading' && previousPhase !== 'loading') spinnerShownAt = performance.now();
    overlay.hidden = !showSpinner && !controller.failed;
    spinner.hidden = !showSpinner;
    overlay.classList.toggle('fade-out', phase === 'fading');
    error.hidden = !controller.failed;
    host.setAttribute('aria-busy', String(controller.busy));
    onChange(phase, previousPhase);
  }

  function clearTimers() {
    clearTimeout(loaderTimer);
    clearTimeout(requestTimer);
  }

  function reset() {
    clearTimers();
    setPhase('idle');
  }

  function start(scenario, {keepVisibleLoader = false} = {}) {
    const { delay, fails } = loadingScenarios[scenario];
    const continueLoading = keepVisibleLoader && (phase === 'loading' || phase === 'fading');
    clearTimers();
    setPhase(continueLoading ? 'loading' : 'pending');
    if (!continueLoading) loaderTimer = setTimeout(() => setPhase('loading'), loadingTiming.loaderDelay);
    requestTimer = setTimeout(() => {
      clearTimeout(loaderTimer);
      const outcome = fails ? 'error' : 'success';
      onResponse?.(outcome);
      if (phase !== 'loading') {
        setPhase(outcome);
        return;
      }
      const fadeOut = () => {
        setPhase('fading');
        requestTimer = setTimeout(() => setPhase(outcome), loadingTiming.fadeDuration);
      };
      const remainingFadeIn = loadingTiming.fadeInDuration - (performance.now() - spinnerShownAt);
      if (remainingFadeIn > 0) requestTimer = setTimeout(fadeOut, remainingFadeIn);
      else fadeOut();
    }, delay);
  }

  reloadButton.onclick = () => {
    onReload?.();
    start('slow');
  };
  return controller;
}
