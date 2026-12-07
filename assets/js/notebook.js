(() => {
  const notebook = document.querySelector('[data-notebook]');
  if (!notebook) return;
  const tools = notebook.querySelector('[data-notebook-tools]');
  const search = notebook.querySelector('[data-note-search]');
  const notes = [...notebook.querySelectorAll('[data-note]')];
  const buttons = [...notebook.querySelectorAll('button[data-topic]')];
  const count = notebook.querySelector('[data-note-count]');
  const empty = notebook.querySelector('[data-note-empty]');
  let topic = '';
  const normalize = value => value.normalize('NFKC').toLocaleLowerCase().trim();
  const index = new Map(notes.map(note => [note, normalize(note.dataset.search)]));
  function filter() {
    const words = normalize(search.value).split(/\s+/u).filter(Boolean);
    let visible = 0;
    notes.forEach(note => {
      const matches = (!topic || note.dataset.topic === topic) && words.every(word => index.get(note).includes(word));
      note.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `${visible} of ${notes.length} ${notes.length === 1 ? 'entry' : 'entries'}`;
    empty.hidden = visible !== 0 || notes.length === 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.topic;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    filter();
  }));
  search.addEventListener('input', filter);
  tools.hidden = false;
})();
