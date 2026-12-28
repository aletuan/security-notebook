(()=>{const id=x=>document.getElementById(x);const slider=id('threshold85');
slider.oninput=()=>{const n=+slider.value;id('value85').textContent=n;id('answer85').textContent=['Đáng ngờ · 18','Được duyệt · 12','Đáng ngờ · 5'].map((label,i)=>label+([18,12,5][i]>=n?' → Cảnh báo':' → Im lặng')).join('    |    ')};
slider.oninput();
})();
