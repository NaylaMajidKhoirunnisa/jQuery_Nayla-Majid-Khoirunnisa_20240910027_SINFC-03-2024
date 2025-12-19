$(document).ready(function(){
  let no = 1;
  
  // Load data dari localStorage
  if(localStorage.getItem("alumniData")){
    let data = JSON.parse(localStorage.getItem("alumniData"));
    data.forEach(nama => {
      $("#tabelAlumni").append("<tr><td>"+no+++"</td><td>"+nama+"</td><td><button class='btnHapus'>Hapus</button></td></tr>");
    });
  }

  // Tambah alumni
  $("#btnTambah").click(function(){
    let nama = $("#namaInput").val();
    if(nama !== ""){
      $("#tabelAlumni").append("<tr><td>"+no+++"</td><td>"+nama+"</td><td><button class='btnHapus'>Hapus</button></td></tr>");
      $("#output").text("Alumni berhasil ditambahkan: " + nama);
      $("#namaInput").val("");

      // Simpan ke localStorage
      let data = JSON.parse(localStorage.getItem("alumniData") || "[]");
      data.push(nama);
      localStorage.setItem("alumniData", JSON.stringify(data));
    }
  });

  // Hapus alumni
  $("#tabelAlumni").on("click",".btnHapus",function(){
    let row = $(this).closest("tr");
    let nama = row.find("td:eq(1)").text();
    row.remove();

    // Hapus dari localStorage
    let data = JSON.parse(localStorage.getItem("alumniData") || "[]");
    data = data.filter(n => n !== nama);
    localStorage.setItem("alumniData", JSON.stringify(data));
  });

  // Ubah warna baris
  $("#btnWarna").click(function(){
    $("#tabelAlumni tr:odd").css("background","#f2f2f2");
    $("#tabelAlumni tr:even").css("background","#ffffff");
  });
});