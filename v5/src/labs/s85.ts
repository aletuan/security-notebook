(()=>{const id=x=>document.getElementById(x);const slider=id('threshold85');
slider.oninput=()=>{const n=+slider.value;id('value85').textContent=n;id('answer85').textContent=['Disputed · 18','Approved · 12','Disputed · 5'].map((label,i)=>label+([18,12,5][i]>=n?' → Alert':' → Quiet')).join('    |    ')};
slider.oninput();
})();
