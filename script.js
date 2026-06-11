async function uploadTugas(){

const nama =
document.getElementById("nama").value;

const kelas =
document.getElementById("kelas").value;

const mapel =
document.getElementById("mapel").value;

const file =
document.getElementById("fileTugas").files[0];

if(!file){
alert("Pilih file!");
return;
}

const fileName =
Date.now()+"_"+file.name;

const {error} =
await supabaseClient.storage
.from("tugas")
.upload(fileName,file);

if(error){
alert(error.message);
return;
}

await supabaseClient
.from("pengumpulan_tugas")
.insert([{
nama,
kelas,
mapel,
file:fileName
}]);

document.getElementById("status")
.innerText =
"Tugas berhasil dikirim!";
}