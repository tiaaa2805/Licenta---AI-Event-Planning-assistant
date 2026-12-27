// Compunere locala din sabloane. Ulterior, acest pas poate apela backendul IA.
function composeEventText({event,kind,tone,names,date,place,extra}) {
    const wedding=event==='wedding';
    const host=names.trim()||(wedding?'[numele cuplului]':'[numele persoanei sarbatorite]');
    const when=date.trim()||'[data sau perioada]';
    const where=place.trim()||'[locul evenimentului]';
    const occasion=wedding?`nunta noastra — ${host}`:`aniversarea lui ${host}`;
    const intros={
        invitation:{warm:'Cele mai frumoase momente sunt cele petrecute impreuna.',elegant:'Avem deosebita placere de a te invita la un moment special.',relaxed:'Pregatim o petrecere si ne-ar placea sa fii alaturi de noi!'},
        announcement:{warm:'Avem o bucurie pe care vrem sa o impartasim cu tine.',elegant:'Ne face placere sa anuntam un eveniment deosebit.',relaxed:'Avem o veste buna: se pregateste o sarbatoare!'},
        reminder:{warm:'Ziua in care ne vom revedea se apropie si ne bucuram ca o vom petrece impreuna.',elegant:'Revenim cu detaliile evenimentului la care te-am invitat.',relaxed:'Se apropie ziua pe care abia o asteptam!'}
    };
    // Pentru aniversari folosim o formulare neutra, fara a presupune genul persoanei.
    const eventLine=wedding?occasion:`aniversare — ${host}`;
    const lead=kind==='invitation'?`Te invitam sa sarbatorim impreuna: ${eventLine}.`:kind==='announcement'?`Vom sarbatori impreuna: ${eventLine}.`:`Iti reamintim detaliile pentru ${eventLine}.`;
    const closing=tone==='elegant'?'Cu drag,\n'+host:tone==='relaxed'?'Ne vedem la petrecere!\n'+host:'Abia asteptam sa ne fii alaturi!\n'+host;
    return [intros[kind][tone],lead,`Cand: ${when}\nUnde: ${where}`,extra.trim(),closing].filter(Boolean).join('\n\n');
}

const textForm=document.querySelector('#text-form');
const output=document.querySelector('#generated-text');
const copyButton=document.querySelector('#copy-text');
const downloadButton=document.querySelector('#download-text');
const statusMessage=document.querySelector('#text-status');
function updateActions(){const empty=!output.value.trim();copyButton.disabled=empty;downloadButton.disabled=empty;}
textForm.addEventListener('submit',event=>{
    event.preventDefault();
    if(output.value.trim()&&!window.confirm('Compunerea unui text nou va inlocui textul din previzualizare. Continui?'))return;
    const fields=Object.fromEntries(new FormData(textForm));
    output.value=composeEventText(fields);
    document.querySelector('#result-tag').textContent='TEXTUL TAU';
    statusMessage.textContent='Textul este pregatit. Il poti edita inainte de folosire.';
    updateActions();output.focus();
});
output.addEventListener('input',()=>{updateActions();statusMessage.textContent='';});
copyButton.addEventListener('click',async()=>{
    const text=output.value;if(!text.trim())return;
    try{
        if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(text);statusMessage.textContent='Text copiat. Il poti lipi intr-un mesaj sau document.';
    }catch{
        output.focus();output.select();statusMessage.textContent='Textul este selectat. Apasa Ctrl + C (sau Command + C pe Mac) pentru a-l copia.';
    }
});
downloadButton.addEventListener('click',()=>{
    if(!output.value.trim())return;
    const blob=new Blob(['\uFEFF'+output.value],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='text-eveniment.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    statusMessage.textContent='Fisierul text a fost pregatit pentru descarcare.';
});
updateActions();
