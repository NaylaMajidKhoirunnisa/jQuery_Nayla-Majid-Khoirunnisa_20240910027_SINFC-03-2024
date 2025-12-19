$(document).ready(function(){

let alumniData = JSON.parse(localStorage.getItem("alumniData") || "[]");
let editIndex = null;

// Fungsi render tabel
function renderTabel(data){
  $("#tabelAlumni tr:gt(0)").remove(); // hapus semua baris kecuali header
  let no = 1;
  data.forEach((alumni, idx) => {
    $("#tabelAlumni").append(`
      <tr>
        <td>${no++}</td>
        <td>${alumni.nama}</td>
        <td>${alumni.tahun}</td>
        <td>${alumni.jurusan}</td>
        <td>
          <button class="edit" data-index="${idx}">Edit</button>
          <button class="hapus" data-index="${idx}">Hapus</button>
        </td>
      </tr>
    `);
  });
  $("#jumlahAlumni").text("Total Alumni: " + data.length);
}

// Load data dari LocalStorage
renderTabel(alumniData);

// Tambah / Update alumni
$("#btnTambah").click(function(){
  let nama = $("#namaAlumni").val().trim();
  let tahun = $("#tahunLulus").val().trim();
  let jurusan = $("#jurusan").val().trim();

  if(nama === "" || tahun === "" || jurusan === ""){
    alert("Harap isi semua field!");
    return;
  }

  let alumniObj = {nama, tahun, jurusan};

  if(editIndex !== null){
    alumniData[editIndex] = alumniObj;
    editIndex = null;
  } else {
    alumniData.push(alumniObj);
  }

  localStorage.setItem("alumniData", JSON.stringify(alumniData));
  renderTabel(alumniData);

  $("#namaAlumni, #tahunLulus, #jurusan").val("");
});

// Hapus alumni
$("#tabelAlumni").on("click",".hapus", function(){
  let idx = $(this).data("index");
  alumniData.splice(idx,1);
  localStorage.setItem("alumniData", JSON.stringify(alumniData));
  renderTabel(alumniData);
});

// Edit alumni
$("#tabelAlumni").on("click",".edit", function(){
  let idx = $(this).data("index");
  let alumni = alumniData[idx];
  $("#namaAlumni").val(alumni.nama);
  $("#tahunLulus").val(alumni.tahun);
  $("#jurusan").val(alumni.jurusan);
  editIndex = idx;
});

// Search/filter
$("#searchAlumni").on("keyup", function(){
  let keyword = $(this).val().toLowerCase();
  let filtered = alumniData.filter(a =>
    a.nama.toLowerCase().includes(keyword) ||
    a.tahun.includes(keyword) ||
    a.jurusan.toLowerCase().includes(keyword)
  );
  renderTabel(filtered);
});

});