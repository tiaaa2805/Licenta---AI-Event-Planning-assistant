// Date fictive pentru explorarea interfetei. Nu sunt generate de IA.
const demoTasks = [
    {title:'Confirma data si rezerva locatia',date:'Pana la 15 ian. 2027',detail:'Compara locatii pentru 120 de invitati. Verifica disponibilitatea, capacitatea si conditiile contractului inainte de rezervare. Responsabil: de stabilit.',done:false},
    {title:'Alege formatia pentru muzica interpretata pe scena',date:'Pana la 31 ian. 2027',detail:'Dupa confirmarea datei, verifica disponibilitatea formatiei, durata programului si echipamentele incluse. Resurse: oferte si contract. Responsabil: de stabilit.',done:false},
    {title:'Stabileste meniul si cerintele alimentare',date:'Pana la 28 feb. 2027',detail:'Discuta meniul in functie de locatie si numarul estimat de invitati. Confirma cu furnizorul cand trebuie comunicat numarul final. Responsabil: de stabilit.',done:false},
    {title:'Pregateste si trimite invitatiile',date:'Pana la 31 mar. 2027',detail:'Necesita data si locatia confirmate. Include o modalitate de raspuns si un termen de confirmare. Resurse: lista invitatilor si modelul invitatiei.',done:false},
    {title:'Confirma invitatii si cantitatile finale',date:'Pana la 31 mai 2027',detail:'Centralizeaza raspunsurile si actualizeaza cantitatile. Termenul final trebuie verificat in contractele furnizorilor.',done:false},
    {title:'Verifica programul si platile restante',date:'Pana la 12 iun. 2027',detail:'Confirma orele cu furnizorii si verifica soldurile contractuale. O sarcina bifata nu confirma automat efectuarea platilor.',done:false}
];
const demoBudget = [
    {category:'Locatie',confirmed:6000,paid:1000},
    {category:'Meniu si bauturi',confirmed:6500,paid:500},
    {category:'Muzica interpretata pe scena',confirmed:2500,paid:500},
    {category:'Foto si video',confirmed:1800,paid:0},
    {category:'Decoratiuni',confirmed:1000,paid:0},
    {category:'Invitatii si alte servicii',confirmed:700,paid:0}
];
const budgetLimit = 20000;
let activeFilter = 'all';
const money = value => new Intl.NumberFormat('ro-RO',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(value);
function renderTasks(){
    const list=document.querySelector('#task-list');list.replaceChildren();let visible=0;
    demoTasks.forEach((task,index)=>{
        if(activeFilter==='done'&&!task.done || activeFilter==='open'&&task.done)return;
        visible++;
        const row=document.createElement('article');row.className='task-row'+(task.done?' is-done':'');
        const top=document.createElement('div');top.className='task-top';
        const input=document.createElement('input');input.type='checkbox';input.id='task-'+index;input.checked=task.done;
        const label=document.createElement('label');label.htmlFor=input.id;label.textContent=task.title;
        const date=document.createElement('span');date.className='task-date';date.textContent=task.date;
        input.addEventListener('change',()=>{task.done=input.checked;renderTasks();const replacement=document.querySelector('#task-'+index);if(replacement)replacement.focus();else document.querySelector(`[data-filter="${activeFilter}"]`).focus();});
        top.append(input,label,date);
        const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Detalii si resurse';const p=document.createElement('p');p.textContent=task.detail;details.append(summary,p);row.append(top,details);list.append(row);
    });
    const completed=demoTasks.filter(t=>t.done).length;
    document.querySelector('#task-stat').textContent=`${completed} / ${demoTasks.length}`;
    document.querySelector('#task-progress').value=completed;
    document.querySelector('#filter-count').textContent=`${visible} ${visible===1?'sarcina':'sarcini'}`;
    document.querySelector('#empty-tasks').hidden=visible!==0;
    const next=demoTasks.find(t=>!t.done);
    document.querySelector('#next-task').textContent=next?`${next.title}. ${next.date}.`:'Ai bifat toate sarcinile din exemplu. Verifica si eventualele plati restante.';
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderTasks();
}));

function updateBudget(){
    // Calculam in centi pentru a evita erorile de rotunjire ale sumelor zecimale.
    const confirmed=demoBudget.reduce((sum,row)=>sum+Math.round(row.confirmed*100),0)/100;
    const paid=demoBudget.reduce((sum,row)=>sum+Math.round(row.paid*100),0)/100;
    document.querySelector('#paid-stat').textContent=money(paid);
    document.querySelector('#remaining-stat').textContent=money(budgetLimit-paid);
    document.querySelector('#confirmed-total').textContent=money(confirmed);
    document.querySelector('#paid-total').textContent=money(paid);
    document.querySelector('#due-total').textContent=money(Math.round((confirmed-paid)*100)/100);
    demoBudget.forEach((row,index)=>{document.querySelector('#due-'+index).textContent=money(Math.round((row.confirmed-row.paid)*100)/100);});
    const message=document.querySelector('#budget-message');message.classList.toggle('is-warning',confirmed>budgetLimit);
    message.textContent=confirmed>budgetLimit?`Costurile confirmate depasesc bugetul cu ${money(confirmed-budgetLimit)}.`:`Dupa acoperirea tuturor costurilor confirmate, rezerva este de ${money(budgetLimit-confirmed)}. Aceasta nu este o oferta si nu include cheltuieli inca necunoscute.`;
}
function renderBudget(){
    const body=document.querySelector('#budget-rows');
    demoBudget.forEach((row,index)=>{
        const tr=document.createElement('tr');const category=document.createElement('th');category.scope='row';category.textContent=row.category;
        const cost=document.createElement('td');cost.textContent=money(row.confirmed);
        const payment=document.createElement('td');const input=document.createElement('input');input.type='number';input.min='0';input.max=String(row.confirmed);input.step='0.01';input.value=String(row.paid);input.className='payment-input';input.setAttribute('aria-label',`Total platit pentru ${row.category}, in EUR`);input.setAttribute('aria-describedby','budget-error');
        input.addEventListener('change',()=>{
            const value=input.valueAsNumber;
            if(!Number.isFinite(value)||value<0||value>row.confirmed||!input.validity.valid){input.setAttribute('aria-invalid','true');document.querySelector('#budget-error').textContent=`Pentru ${row.category}, introdu o suma intre 0 si ${money(row.confirmed)}, cu cel mult doua zecimale. Totalurile folosesc ultima valoare valida.`;return;}
            row.paid=Math.round(value*100)/100;input.removeAttribute('aria-invalid');
            if(!document.querySelector('[aria-invalid="true"]'))document.querySelector('#budget-error').textContent='';updateBudget();
        });
        payment.append(input);const due=document.createElement('td');due.id='due-'+index;tr.append(category,cost,payment,due);body.append(tr);
    });updateBudget();
}
document.querySelector('#export-summary').addEventListener('click',()=>{
    if(document.querySelector('[aria-invalid="true"]')){document.querySelector('#export-status').textContent='Corecteaza sumele marcate inainte de export.';return;}
    const lines=['PLAN DE EXEMPLU — DATE ILUSTRATIVE','Nunta | Brasov | 19 iunie 2027 | 120 de invitati',`Buget total: ${money(budgetLimit)}`,'','SARCINI',...demoTasks.map(t=>`${t.done?'[x]':'[ ]'} ${t.title} — ${t.date}\n    ${t.detail}`),'','BUGET',...demoBudget.map(r=>`${r.category}: confirmat ${money(r.confirmed)}, platit ${money(r.paid)}, rest ${money(Math.round((r.confirmed-r.paid)*100)/100)}`),'','Valorile sunt ilustrative si nu reprezinta oferte de la furnizori.'];
    const blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='rezumat-eveniment-demonstrativ.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);document.querySelector('#export-status').textContent='Rezumatul este pregatit pentru descarcare.';
});
renderTasks();renderBudget();
