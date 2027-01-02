const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const compareInputs = document.querySelectorAll('.compare-package');
const compareCount = document.getElementById('compareCount');
const comparePlaceholder = document.getElementById('comparePlaceholder');
const compareTableWrap = document.getElementById('compareTableWrap');
function updatePackageComparison() {
  if (!compareCount) return;
  const selected = [...compareInputs].filter(input => input.checked);
  compareCount.textContent = selected.length + ' dipilih';
  const ready = selected.length >= 2;
  comparePlaceholder.hidden = ready;
  compareTableWrap.hidden = !ready;
  if (ready) comparePlaceholder.textContent = 'Perbandingan tersedia.';
}
compareInputs.forEach(input => input.addEventListener('change', updatePackageComparison));
updatePackageComparison();
