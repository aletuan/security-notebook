(()=>{
const picker=document.getElementById('pick82'),rows=document.querySelectorAll('#records82 li');
function filter82(){
 let n=0;
 for(const row of rows){
 row.hidden=!!picker.value&&!row.dataset.keys.split(' ').includes(picker.value);
 if(!row.hidden)n++;
 }
 document.getElementById('status82').textContent=n+' of '+rows.length+' records · School local time';
}
picker.addEventListener('change',filter82);filter82();
})();
