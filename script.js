
// Navigasi aktif mengikuti posisi scroll
const navBtns = document.querySelectorAll('.nav-btn');
const sections = ['soal1','soal2'].map(id => document.getElementById(id));
window.addEventListener('scroll', () => {
  let current = 'soal1';
  sections.forEach(sec => { if (sec && sec.getBoundingClientRect().top <= 180) current = sec.id; });
  navBtns.forEach(btn => btn.classList.toggle('active', btn.getAttribute('href') === '#' + current));
  document.getElementById('topBtn').style.display = window.scrollY > 500 ? 'block' : 'none';
});
// Klik kotak flowchart untuk menandai langkah yang sedang dibaca
document.querySelectorAll('.flow-box').forEach(box => {
  box.addEventListener('click', () => {
    const col = box.closest('.flow-col');
    col.querySelectorAll('.flow-box').forEach(b => b.classList.remove('active'));
    box.classList.add('active');
  });
});
document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('topBtn').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
