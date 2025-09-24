document.addEventListener('DOMContentLoaded', ()=>{
  function escapeText(s){
    if(s == null) return '';
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]);
  }

  const highlightsList = document.getElementById('highlights-list');
  if(highlightsList){
    fetch('data/highlights.json')
      .then(r=>r.json())
      .then(data=>{
        highlightsList.innerHTML = '';
        (data || []).forEach(h => {
          const li = document.createElement('li');
          li.textContent = (h.title || 'Untitled') + ' — ' + (h.desc || '');
          highlightsList.appendChild(li);
        });
      }).catch(()=>{highlightsList.innerHTML='<li>Unable to load highlights</li>'})
  }

  const gallery = document.getElementById('gallery');
  if(gallery){
    fetch('data/gallery.json').then(r=>{
      if(!r.ok) throw new Error('Network');
      return r.json();
    }).then(data=>{
      gallery.innerHTML = '';
      const images = data.images || [];
      images.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Gallery image';
        img.style.height = '200px';
        img.style.objectFit = 'cover';
        img.loading = 'lazy';
        gallery.appendChild(img);
      });
    }).catch(()=>{gallery.innerText='Unable to load gallery'})
  }

  const eventsList = document.getElementById('events-list');
  if(eventsList){
    fetch('data/events.xml').then(r=>{
      if(!r.ok) throw new Error('Network');
      return r.text();
    }).then(str=>{
      const parser = new DOMParser();
      const xml = parser.parseFromString(str,'application/xml');
      const events = Array.from(xml.querySelectorAll('event'));
      eventsList.innerHTML = '';
      events.forEach(ev => {
        const name = ev.querySelector('name')?.textContent || '';
        const date = ev.querySelector('date')?.textContent || '';
        const li = document.createElement('li');
        li.textContent = `${date}: ${name}`;
        eventsList.appendChild(li);
      });
      if(events.length === 0) eventsList.innerHTML = '<li>No events found.</li>';
    }).catch(()=>{eventsList.innerHTML='<li>Unable to load events</li>'})
  }

  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const result = document.getElementById('contact-result');
      if(!name||!email||!message){
        result.textContent = 'Please fill all fields.'; 
        result.focus?.();
        return;
      }
      result.textContent = 'Thank you — message accepted (demo only).';
      form.reset();
    })
  }
});
