window.itemPageDemo = (() => {
  const get = selector => document.querySelector(selector);
  const encode = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const content = get('#itemContent');
  let mode = 'fast', currentBreed = null, started = 0, events = [];
  const loading = createLoadingState(get('#itemViewport'), {
    onChange: updateTimeline,
    onReload: () => beginRequest(currentBreed, 'Reload started on the item page')
  });

  function log(message) {
    events.push({time: Math.round(performance.now() - started), message});
    get('#itemEvents').innerHTML = events.map(event => `<li><span>${event.time.toLocaleString('en')} ms</span>${encode(event.message)}</li>`).join('');
  }
  function status(text) { get('#itemStatus').textContent = text; }
  function reset() {
    loading.reset();
    currentBreed = null;
    get('#tableExample').hidden = false;
    get('#itemExample').hidden = true;
    content.hidden = true;
    get('#itemEvents').innerHTML = '<li class="trace-prompt">Choose a scenario, then click a breed to start loading.</li>';
    status('Ready to start');
  }
  function populate(breed) {
    get('#itemViewport').scrollTop = 0;
    get('#itemName').textContent = breed.name;
    const fields = [['Country of origin', breed.country], ['Breed size', breed.size], ['Typical weight', `${breed.weight} kg`], ['Coat', breed.coat]];
    const traits = [['Activity level', breed.activity], ['Coat length / type', breed.coat], ['Example ID', `BR-${String(breed.id+1).padStart(3,'0')}`]];
    const rows = values => values.map(([label,value]) => `<div><dt>${label}</dt><dd>${encode(value)}</dd></div>`).join('');
    get('#itemFields').innerHTML = rows(fields);
    get('#itemTraits').innerHTML = rows(traits);
  }
  function beginRequest(breed, message) {
    currentBreed = breed;
    events = [];
    started = performance.now();
    get('#tableExample').hidden = true;
    get('#itemExample').hidden = false;
    get('#itemTrace').hidden = false;
    log(message);
  }
  function open(breed) {
    beginRequest(breed, 'Navigated to the item page immediately');
    loading.start(mode);
  }
  function updateTimeline(phase, previousPhase) {
    switch (phase) {
      case 'pending':
        content.hidden = true;
        status('Waiting · no loader yet');
        log('Request started; content area is empty');
        break;
      case 'loading':
        status('Loading · request still pending');
        log(`${loadingTiming.loaderDelay} ms threshold reached; show loader`);
        break;
      case 'fading':
        log('Response received successfully');
        status('Success · fading out loader');
        log(`Fade out loader over ${loadingTiming.fadeDuration} ms`);
        break;
      case 'success':
        if (previousPhase !== 'fading') log('Response received successfully');
        populate(currentBreed);
        content.hidden = false;
        status('Loaded');
        log('Display the complete item page');
        break;
      case 'error':
        status('Error · Reload is available');
        log('Request failed; show error with Reload');
        break;
    }
  }
  return {reset, open, setMode(value) { mode = value; }, get mode() { return mode; }};
})();
