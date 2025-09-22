let certID = 1;

document.getElementById("certForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const course = document.getElementById("course").value;
  const date = document.getElementById("date").value;
  const fileInput = document.getElementById("file");
  const file = fileInput.files[0];
  const fileName = file ? file.name : "N/A";

  // Simulate verification randomly
  const status = Math.random() > 0.3 ? "Verified" : "Forged";
  const statusClass = status === "Verified" ? "green" : "red";

  const dashboard = document.getElementById("dashboard");

  // Create card
  const card = document.createElement("div");
  card.className = `card ${statusClass}`;
  card.id = `cert-${certID}`;

  // Certificate info
  const infoDiv = document.createElement("div");
  infoDiv.innerHTML = `
    <strong>ID:</strong> ${certID} <br>
    <strong>Name:</strong> ${name} <br>
    <strong>Course:</strong> ${course} <br>
    <strong>Date:</strong> ${date} <br>
    <strong>Status:</strong> ${status} <br>
    <strong>File:</strong> ${fileName}
  `;

  // File preview (if image)
  const previewDiv = document.createElement("div");
  if (file && file.type.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    previewDiv.appendChild(img);
  }

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.onclick = () => card.remove();

  // Append to card
  card.appendChild(infoDiv);
  card.appendChild(previewDiv);
  card.appendChild(delBtn);

  dashboard.appendChild(card);

  certID++;
  document.getElementById("certForm").reset();
});
