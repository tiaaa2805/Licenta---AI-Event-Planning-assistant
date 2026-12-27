// Sugestii locale, afișate numai la cererea utilizatorului.
(function () {
    const tips = [
        {title:'Alege ce conteaza.',text:'Noteaza trei lucruri la care tii cel mai mult: muzica, mancarea, locatia sau timpul cu cei dragi. Te vor ajuta sa alegi intre alternative.'},
        {title:'Lasa loc pentru neprevazut.',text:'Pastreaza o rezerva in buget. Sumele inca neachitate pot fi deja promise prin contracte, chiar daca banii sunt disponibili acum.'},
        {title:'Un pas inaintea urmatorului.',text:'Confirma data si locatia inainte de a trimite invitatiile finale. Activitatile independente pot fi pregatite in paralel.'},
        {title:'Cuvintele tale sunt suficiente.',text:'Incepe cu cateva propozitii. Poti spune ce stii sigur si ce este inca flexibil, fara sa ai toate detaliile stabilite.'},
        {title:'Verifica inainte de trimitere.',text:'Reciteste numele, data si locatia din invitatie. Pentru detalii neconfirmate, pastreaza un semn clar ca trebuie completate.'}
    ];
    const page=location.pathname.split('/').pop();
    let index=page==='texte.html'?4:page==='plan.html'?1:0;
    function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;}
    function button(className,label,text){const node=el('button',className,text);node.type='button';node.setAttribute('aria-label',label);return node;}
    const aside=el('aside','edge-assistant');aside.setAttribute('aria-label','Idei pentru organizare');
    const panel=el('section','edge-panel');panel.id='planning-tip';panel.hidden=true;panel.setAttribute('aria-labelledby','planning-tip-title');
    const header=el('div','edge-panel-header');header.append(el('span','','UN GAND DE PASTRAT'));
    const close=button('edge-close','Inchide sugestia','×');header.append(close);
    const content=el('div');content.setAttribute('aria-live','polite');content.setAttribute('aria-atomic','true');
    const title=el('h2');title.id='planning-tip-title';title.tabIndex=-1;
    const description=el('p');content.append(title,description);
    const controls=el('div','edge-controls');const count=el('span','edge-count');
    const next=button('edge-next','Arata urmatoarea idee','Alta idee ↗');controls.append(count,next);panel.append(header,content,controls);
    const trigger=button('edge-trigger','Deschide o idee pentru organizare');trigger.setAttribute('aria-controls',panel.id);trigger.setAttribute('aria-expanded','false');
    const icon=el('span','edge-trigger-icon','✧');icon.setAttribute('aria-hidden','true');trigger.append(icon,el('span','edge-trigger-label','O idee'));
    const top=button('edge-top','Inapoi la inceputul paginii','↑');top.hidden=true;
    aside.append(panel,trigger,top);document.body.append(aside);
    function render(){title.textContent=tips[index].title;description.textContent=tips[index].text;count.textContent=`${index+1} / ${tips.length}`;}
    function hide(returnFocus=false){panel.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-label','Deschide o idee pentru organizare');if(returnFocus)trigger.focus();}
    trigger.addEventListener('click',()=>{if(!panel.hidden){hide();return;}panel.hidden=false;trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-label','Inchide sugestia');title.focus();});
    close.addEventListener('click',()=>hide(true));
    next.addEventListener('click',()=>{index=(index+1)%tips.length;render();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden)hide(true);});
    document.addEventListener('click',event=>{if(!panel.hidden&&!aside.contains(event.target))hide();});
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
    top.addEventListener('click',()=>{window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'});const mainTitle=document.querySelector('h1');if(mainTitle){mainTitle.setAttribute('tabindex','-1');mainTitle.focus({preventScroll:true});}});
    function updateScroll(){top.hidden=window.scrollY<450;}
    window.addEventListener('scroll',updateScroll,{passive:true});render();updateScroll();
}());
