const nama = document.getElementById('nama');
const npm = document.getElementById('npm');
const jurusan = document.getElementById('jurusan');
const bio = document.getElementById('bio');
const foto = document.getElementById('foto');

const prevNama = document.getElementById('preview-nama');
const prevNpm = document.getElementById('preview-npm');
const prevJurusan = document.getElementById('preview-jurusan');
const prevBio = document.getElementById('preview-bio');
const prevFoto = document.getElementById('preview-foto');

function updatePreview() {
  prevNama.textContent = nama.value || 'Nama Anda';
  prevNpm.textContent = npm.value || 'NPM';
  prevJurusan.textContent = jurusan.value || 'Jurusan';
  prevBio.textContent = bio.value || 'Bio singkat akan muncul di sini.';

  if (foto.value.trim() !== '') {
    prevFoto.src = foto.value;
  } else {
    prevFoto.removeAttribute('src');
  }
}

[nama, npm, jurusan, bio, foto].forEach(el => {
  el.addEventListener('input', updatePreview);
});
