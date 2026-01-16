document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let birth = document.getElementById("birth").value;
  let message = document.getElementById("messageText").value;

  let gender = document.querySelector('input[name="gender"]:checked');

  if (name === "") {
    alert("Nama wajib diisi");
    return;
  }

  let currentTime = new Date().toString();

  document.getElementById("result").innerHTML = `
    <p><b>Current time:</b> ${currentTime}</p>
    <p><b>Nama:</b> ${name}</p>
    <p><b>Tanggal Lahir:</b> ${birth}</p>
    <p><b>Jenis Kelamin:</b> ${gender ? gender.value : ""}</p>
    <p><b>Pesan:</b> ${message}</p>
  `;
});
