// Struktur navigasi dan routing sederhana
const pages = ['dashboard', 'generator', 'card', 'export'];
function showPage(page) {
  pages.forEach(p => {
    document.getElementById(p).style.display = p === page ? 'block' : 'none';
    document.getElementById('nav-' + p).classList.toggle('active', p === page);
  });
}
document.addEventListener('DOMContentLoaded', () => {
  pages.forEach(p => {
    document.getElementById('nav-' + p).onclick = () => showPage(p);
  });
  showPage('dashboard');
});
// Fitur lain akan ditambahkan di sini
// Foto karyawan dan logo perusahaan
function handlePhotoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    window.employeePhotoUrl = ev.target.result;
    document.getElementById('photoContainer').innerHTML = `<img src='${ev.target.result}' class='employee-photo' style='transform:scale(${window.photoScale||1}) translate(${window.photoX||0}px,${window.photoY||0}px);'/>`;
    document.getElementById('photoControls').classList.add('active');
  };
  reader.readAsDataURL(file);
}

function handleLogoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    window.companyLogoUrl = ev.target.result;
    document.getElementById('logoContainer').innerHTML = `<img src='${ev.target.result}' class='company-logo'/>`;
  };
  reader.readAsDataURL(file);
}

function updatePhotoControls() {
  window.photoScale = parseFloat(document.getElementById('photoScale').value);
  window.photoX = parseInt(document.getElementById('photoX').value);
  window.photoY = parseInt(document.getElementById('photoY').value);
  if (window.employeePhotoUrl) {
    document.getElementById('photoContainer').innerHTML = `<img src='${window.employeePhotoUrl}' class='employee-photo' style='transform:scale(${window.photoScale}) translate(${window.photoX}px,${window.photoY}px);'/>`;
  }
}

// Preview kartu karyawan
function handleEmployeeSelect(e) {
  const idx = e.target.value;
  if (idx === '' || !window.employees[idx]) {
    document.getElementById('generateCard').disabled = true;
    // Reset preview
    document.getElementById('employeeNameCard').textContent = 'NAMA KARYAWAN';
    document.getElementById('nipCard').textContent = 'XX-XX-XXXX-XXXX-XXXX-X';
    document.getElementById('positionCard').textContent = 'JABATAN';
    document.getElementById('divisionCard').textContent = 'DIVISI';
    document.getElementById('companyNameFront').textContent = 'PERUSAHAAN';
    document.getElementById('companyNameBack').textContent = 'PERUSAHAAN';
    document.getElementById('photoContainer').innerHTML = 'FOTO';
    document.getElementById('logoContainer').innerHTML = 'LOGO';
    document.getElementById('qrContainer').innerHTML = 'QR';
    return;
  }
  const emp = window.employees[idx];
  document.getElementById('employeeNameCard').textContent = emp.name;
  document.getElementById('nipCard').textContent = emp.nip;
  document.getElementById('positionCard').textContent = emp.position;
  document.getElementById('divisionCard').textContent = emp.division;
  document.getElementById('companyNameFront').textContent = emp.company;
  document.getElementById('companyNameBack').textContent = emp.company;
  // Foto
  if (window.employeePhotoUrl) {
    document.getElementById('photoContainer').innerHTML = `<img src='${window.employeePhotoUrl}' class='employee-photo' style='transform:scale(${window.photoScale||1}) translate(${window.photoX||0}px,${window.photoY||0}px);max-width:100%;max-height:100%;object-fit:cover;'/>`;
  } else {
    document.getElementById('photoContainer').innerHTML = 'FOTO';
  }
  // Logo
  if (window.companyLogoUrl) {
    document.getElementById('logoContainer').innerHTML = `<img src='${window.companyLogoUrl}' class='company-logo' style='max-width:100%;max-height:100%;object-fit:contain;'/>`;
  } else {
    document.getElementById('logoContainer').innerHTML = 'LOGO';
  }
  // QR
  if (document.getElementById('includeQR').checked) {
    document.getElementById('qrContainer').innerHTML = '';
    new window.QRCode(document.getElementById('qrContainer'), {
      text: emp.nip,
      width: 60,
      height: 60
    });
  } else {
    document.getElementById('qrContainer').innerHTML = 'QR';
  }
  document.getElementById('generateCard').disabled = false;
}

// QR Code
function updateQR() {
  const qrContainer = document.getElementById('qrContainer');
  qrContainer.innerHTML = '';
  if (document.getElementById('includeQR').checked && window.currentEmployee) {
    new window.QRCode(qrContainer, {
      text: window.currentEmployee.nip,
      width: 60,
      height: 60
    });
  }
}
document.getElementById('includeQR').addEventListener('change', updateQR);

// Export PDF/PNG
function exportToPDF() {
  const card = document.getElementById('cardFront');
  card.style.width = '856px'; // 85.6mm x 10 (skala px)
  card.style.height = '540px'; // 54mm x 10
  window.html2canvas(card, { scale: 3, useCORS: true }).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:[85.6,54]});
    pdf.addImage(imgData, 'PNG', 0, 0, 85.6, 54);
    pdf.save('KartuKaryawan.pdf');
    card.style.width = '';
    card.style.height = '';
  });
}
function exportToPNG() {
  const card = document.getElementById('cardFront');
  card.style.width = '856px';
  card.style.height = '540px';
  window.html2canvas(card, { scale: 3, useCORS: true }).then(canvas => {
    const link = document.createElement('a');
    link.download = 'KartuKaryawan.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    card.style.width = '';
    card.style.height = '';
  });
}
// Tampilkan tombol export setelah generate kartu
function generateCard() {
  document.getElementById('exportButtons').classList.remove('hidden');
  updateQR();
  showAlert('Kartu karyawan siap diexport!', 'success');
}
// ...existing code...
