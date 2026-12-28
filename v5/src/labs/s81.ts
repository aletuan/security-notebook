(()=>{
const get=id=>document.getElementById(id+'81'), records=[];
for(let i=0;i<300;i++)if(i%2===0||i===61)records.push({time:'01:'+ (55+Math.floor(i/60))+':'+String(i%60).padStart(2,'0'),result:i===61?'Allowed':'Denied',actor:i===61?'Exam App':'Gallery'});
function draw(){
const n=+get('limit').value;
get('rule').setAttribute('d','M40 '+(192-n)+'H328');
get('val').textContent=n;
get('out').textContent=150>n?'02:00 · Alert fired. 150 exceeds '+n+'.':'02:00 · No alert. 150 does not exceed '+n+'.';
const list=records.filter(r=>get('filter').selectedIndex===2||r.result===get('filter').value);
get('count').textContent=list.length+' of 151 records · 01:55 to 02:00 (local time)';
get('rows').replaceChildren(...list.map(r=>{const row=document.createElement('div');row.textContent=r.time+' · '+r.actor+' · Read exam scores · '+r.result+(r.result==='Denied'?' (missing permission)':'');return row}))
}
get('limit').oninput=get('filter').onchange=draw;draw()
})();
