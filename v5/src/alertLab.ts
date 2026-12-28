export function setupAlertLab(vi: boolean) {
  const element = (name: string) => document.getElementById(name + '81')!;
  const lab = element('lab');
  const limit = element('limit') as HTMLInputElement;
  const filter = element('filter') as HTMLSelectElement;
  const rows = element('rows');
  const denied = vi ? 'Bị từ chối' : 'Denied';
  const allowed = vi ? 'Được phép' : 'Allowed';
  const missing = vi ? ' (thiếu quyền)' : ' (missing permission)';
  const action = vi ? 'Đọc điểm thi' : 'Read exam scores';

  function updateThreshold() {
    const n = Number(limit.value);
    element('rule').setAttribute('d', 'M40 ' + (192 - n) + 'H328');
    element('val').textContent = String(n);
    const message = vi
      ? (150 > n ? 'Có cảnh báo. 150 vượt ' : 'Không cảnh báo. 150 không vượt ')
      : (150 > n ? 'Alert fired. 150 exceeds ' : 'No alert. 150 does not exceed ');
    element('out').textContent = '02:00 · ' + message + n + '.';
  }

  let records: {result: string, text: string}[] | undefined;
  function createRecords() {
    const items = [];
    for (let i = 0; i < 300; i++) {
      const success = i === 61;
      if (!success && i % 2) continue;
      const time = '01:' + (55 + Math.floor(i / 60)) + ':' + String(i % 60).padStart(2, '0');
      const result = success ? allowed : denied;
      const actor = success ? 'Exam App' : 'Gallery';
      items.push({result, text: [time, actor, action, result].join(' · ') + (success ? '' : missing)});
    }
    return items;
  }

  let lastFilter = -1;
  let observer: IntersectionObserver | undefined;
  function renderRecords() {
    if (records && lastFilter === filter.selectedIndex) return;
    observer?.disconnect();
    records ??= createRecords();
    lastFilter = filter.selectedIndex;
    const list = records.filter(r => lastFilter === 2 || r.result === filter.value);
    element('count').textContent = list.length + (vi
      ? ' trong 151 bản ghi · 01:55 đến 02:00 (giờ địa phương)'
      : ' of 151 records · 01:55 to 02:00 (local time)');
    rows.replaceChildren(...list.map(record => {
      const row = document.createElement('div');
      row.textContent = record.text;
      return row;
    }));
  }

  limit.addEventListener('input', updateThreshold);
  filter.addEventListener('change', renderRecords);
  lab.addEventListener('focusin', renderRecords, {once: true});
  updateThreshold();
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) renderRecords();
    }, {rootMargin: '200px 0px'});
    observer.observe(lab);
  } else {
    renderRecords();
  }
}
