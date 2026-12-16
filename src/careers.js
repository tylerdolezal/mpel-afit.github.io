(() => {
  'use strict';
  const cfg = window.MPEL_CONFIG || {};
  const recipient = String(cfg.applicationEmail || '').trim();
  const mailboxReady = cfg.applicationsEnabled === true &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient) &&
    !/placeholder|example|changeme/i.test(recipient);
  const filters = document.querySelector('#filters');
  const list = document.querySelector('#position-list');
  const detail = document.querySelector('#position-detail');
  const notice = document.querySelector('#recruitment-notice');
  let positions = [], activeFilter = 'all', selected = null;
  // Split on whitespace. Both live count and final validation use the same rule.
  const wordCount = s => String(s).trim().split(/\s+/u).filter(Boolean).length;
  const statusName = p => ({example:'Example posting',open:'Open',closed:'Closed',planned:'Planned'})[p.status] || 'Not open';
  const canSend = p => mailboxReady && p.status === 'open';
  const create = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  const listItems = (heading, items) => {
    const fragment = document.createDocumentFragment();
    fragment.append(create('h3',heading));
    const ul = create('ul');
    for(const item of items || []) ul.append(create('li',item));
    fragment.append(ul);
    return fragment;
  };
  function render() {
    list.replaceChildren();
    const visible = positions.filter(p => activeFilter === 'all' || p.category === activeFilter);
    if (!visible.length) { list.append(create('p','No positions in this category.','muted')); return; }
    for (const p of visible) {
      const article = create('article',null,'position' + (p.id === selected?.id ? ' selected' : ''));
      const head = create('div',null,'card-head');
      head.append(create('h3',p.title),create('span',statusName(p),'tag '+p.status));
      article.append(head,create('p',p.category+' · '+p.id,'muted'),create('p',p.summary));
      const b = create('button',p.id === selected?.id ? 'Selected position' : 'View position →','button outline');
      b.type='button'; b.setAttribute('aria-expanded',String(p.id === selected?.id)); b.setAttribute('aria-controls','position-detail');
      b.addEventListener('click',()=>selectPosition(p));
      article.append(b); list.append(article);
    }
  }
  function selectPosition(p) {
    if (selected?.id === p.id && !detail.hidden) { detail.scrollIntoView({block:'start',behavior:'smooth'}); return; }
    selected=p; render(); detail.replaceChildren(); detail.hidden=false;
    const title=create('h2',p.title); title.id='detail-title'; title.tabIndex=-1;
    const meta=create('div',null,'position-meta');
    meta.append(create('span',p.category,'tag'),create('span',statusName(p),'tag '+p.status),create('span',p.id,'tag'));
    detail.append(title,meta,create('p',p.description),listItems('Research focus',p.focus),listItems('Background and qualifications',p.qualifications));
    if(p.funding) detail.append(create('p','Funding: '+p.funding,'muted'));
    if(p.deadline) detail.append(create('p','Deadline: '+p.deadline,'muted'));
    if (typeof p.officialUrl === 'string' && /^https:\/\//i.test(p.officialUrl)) {
      const official=create('a','Official application information →','button outline');official.href=p.officialUrl;official.target='_blank';official.rel='noopener noreferrer'; detail.append(official);
    }
    const usable=canSend(p);
    if (p.status === 'closed') {
      detail.append(create('p','This posting is closed. No application draft is available.','notice'));
    } else {
      const form=create('form',null,'app-form');
      // Static markup only. All posting data is inserted through textContent.
      form.innerHTML=`<h3>Prepare a statement of interest</h3>
        <p class="muted" id="draft-mode"></p>
        <div class="fields"><div class="field"><label for="applicant-name">Full name</label><input id="applicant-name" name="name" autocomplete="name" maxlength="150" required></div>
        <div class="field"><label for="applicant-email">Email address</label><input id="applicant-email" type="email" name="email" autocomplete="email" maxlength="254" required></div></div>
        <div class="field"><label for="mission">Mission statement (500 words maximum)</label>
        <p class="muted" id="mission-help" style="margin:0">What do you hope to accomplish through this research, why is it important to you, and how does your background or interests align with the selected position?</p>
        <textarea id="mission" name="mission" rows="7" required aria-describedby="mission-help word-count" placeholder="Describe your research goals and alignment with this position…"></textarea>
        <div id="word-count" class="count" aria-live="polite">0 / 500 words</div></div>
        <p class="muted"><strong>CV / résumé:</strong> Prepare a PDF, DOC or DOCX file and attach it manually to your email. This site does not accept uploaded documents or send them.</p>
        <div class="actions"><button class="button" id="prepare-draft" type="submit">Prepare email draft →</button></div>
        <p id="form-message" role="status" class="muted" style="margin-top:10px"></p>
        <div id="draft-output" hidden><h3>Email draft</h3><pre class="draft-preview" id="draft-text" tabindex="0"></pre><div class="actions">
        <button type="button" class="button outline" id="copy-draft">Copy draft</button>
        <button type="button" class="button outline" id="download-draft">Download draft (.txt)</button>
        <a class="button" id="open-email" hidden>Open email app →</a></div><p class="muted" id="email-help" style="margin-top:10px"></p></div>`;
      detail.append(form);
      const $ = id=>form.querySelector('#'+id);
      const name=$('applicant-name'), email=$('applicant-email'), mission=$('mission'), prepare=$('prepare-draft'), count=$('word-count'), output=$('draft-output'), msg=$('form-message'), openEmail=$('open-email');
      let draftText='';
      $('draft-mode').textContent=usable?'Your browser will prepare a draft addressed to '+recipient+'. You review and send it in your email app.':'Preview only. You can prepare and download a draft, but the approved recruitment mailbox is not enabled for this posting.';
      function validate() {
        const n=wordCount(mission.value), valid=n<=500;
        count.textContent=n+' / 500 words'+(valid?'':' · Reduce your statement to 500 words or fewer');
        count.classList.toggle('error',!valid);
        mission.setCustomValidity(!valid?'Your mission statement exceeds 500 words.':(n===0&&mission.value.length>0?'Please write a statement.':''));
        mission.setAttribute('aria-invalid',String(!valid));
        prepare.disabled=!valid;
        return valid && n>0;
      }
      function invalidate(){output.hidden=true;draftText='';openEmail.removeAttribute('href');msg.textContent='';validate();}
      form.addEventListener('input',invalidate);
      form.addEventListener('submit',e=>{
        e.preventDefault();
        if(!validate() || !form.reportValidity() || !name.value.trim()) {msg.textContent='Please provide your name, a valid email address and a mission statement of 1–500 words.';return;}
        const subject='MPEL expression of interest | '+p.id+' | '+p.title;
        const body='Dear MPEL team,\n\nI would like to express my interest in '+p.title+' ('+p.id+').\n\nName: '+name.value.trim()+'\nEmail: '+email.value.trim()+'\n\nMission statement:\n'+mission.value.trim()+'\n\nCV/résumé: [Attach PDF, DOC or DOCX before sending.]\n\nRespectfully,\n'+name.value.trim();
        draftText='To: '+(usable?recipient:'[Approved recruitment mailbox pending]')+'\nSubject: '+subject+'\n\n'+body;
        $('draft-text').textContent=draftText;
        output.hidden=false;
        msg.textContent='Draft prepared. Review the text before sending or downloading.';
        const href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
        // Some clients impose short URL limits; a text copy/download always works.
        openEmail.hidden=!usable||href.length>1900;
        if(usable&&href.length<=1900) openEmail.href=href;
        $('email-help').textContent=usable?(href.length>1900?'This draft is too long for reliable mailto delivery. Copy or download it into a new email addressed to '+recipient+', then attach your CV.':'Your email app opens an unsent draft. Attach your CV manually, review the message and send it yourself. If your client does not open, copy or download the draft.'):'Example draft only. No message will be sent to the placeholder address.';
        $('draft-text').focus();
      });
      $('copy-draft').addEventListener('click',async()=>{
        if(!draftText) return;
        try {await navigator.clipboard.writeText(draftText); msg.textContent='Draft copied.';}
        catch {const range=document.createRange();range.selectNodeContents($('draft-text'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);msg.textContent='Draft selected. Use your keyboard to copy it, or download the text file.';}
      });
      $('download-draft').addEventListener('click',()=>{
        if(!draftText) return;
        const url=URL.createObjectURL(new Blob([draftText],{type:'text/plain;charset=utf-8'}));
        const a=create('a');a.href=url;a.download='MPEL_'+p.id.replace(/[^a-zA-Z0-9_-]/g,'_')+'_interest.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
        msg.textContent='Draft download requested. Your application has not been submitted.';
      });
    }
    detail.scrollIntoView({block:'start',behavior:'smooth'});title.focus({preventScroll:true});
  }
  filters.addEventListener('click',e=>{
    const b=e.target.closest('button[data-filter]'); if(!b)return;
    activeFilter=b.dataset.filter;
    filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    if(selected&&activeFilter!=='all'&&selected.category!==activeFilter){selected=null;detail.hidden=true;detail.replaceChildren();}
    render();
  });
  fetch('positions.json',{cache:'no-cache'}).then(r=>{
    if(!r.ok)throw Error('Could not load positions');
    return r.json();
  }).then(data=>{
    if(!Array.isArray(data))throw Error('Invalid job list');
    positions=data.filter(p=>p&&typeof p.id==='string'&&typeof p.title==='string');
    if(positions.some(canSend)){
      notice.replaceChildren(create('p','Expressions of interest are prepared in your browser and sent manually through your email app. Example and planned postings cannot receive applications.'));
    }
    render();
  }).catch(()=>{
    list.replaceChildren(create('p','The positions list could not be loaded. If you opened index.html directly, serve the website over HTTP (see README.md).','notice'));
  });
})();
