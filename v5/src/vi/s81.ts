(()=>{
const get=id=>document.getElementById(id+'81'), records=[];
for(let i=0;i<300;i++)if(i%2===0||i===61)records.push({time:'01:'+ (55+Math.floor(i/60))+':'+String(i%60).padStart(2,'0'),result:i===61?'Được phép':'Bị từ chối',actor:i===61?'Exam App':'Gallery'});
function draw(){
const n=+get('limit').value;
get('rule').setAttribute('d','M40 '+(192-n)+'H328');
get('val').textContent=n;
get('out').textContent=150>n?'02:00 · Có cảnh báo. 150 vượt '+n+'.':'02:00 · Không cảnh báo. 150 không vượt '+n+'.';
const list=records.filter(r=>get('filter').selectedIndex===2||r.result===get('filter').value);
get('count').textContent=list.length+' trong 151 bản ghi · 01:55 đến 02:00 (giờ địa phương)';
get('rows').replaceChildren(...list.map(r=>{const row=document.createElement('div');row.textContent=r.time+' · '+r.actor+' · Đọc điểm thi · '+r.result+(r.result==='Bị từ chối'?' (thiếu quyền)':'');return row}))
}
get('limit').oninput=get('filter').onchange=draw;draw()
})();
