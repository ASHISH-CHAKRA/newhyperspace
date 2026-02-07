// ================================
// LEADER DESK - FINAL JS (IMAGE CHECK ADDED)
// ================================

let complaints = [
  {
    name: "Shivam Kumar",
    problem: "Stray Animal",
    location: "Sec-4 Gurugram",
    image: "images/stray.jpg",
    inProgress: false,
    startedAt: null,
    proofUploaded: false   // 👈 NEW
  },
  {
    name: "Ashish Nagarkoti",
    problem: "Garbage",
    location: "Sec-9 Noida",
    image: "images/road.jpg",
    inProgress: false,
    startedAt: null,
    proofUploaded: false
  },
  {
    name: "Aditi",
    problem: "Street Light",
    location: "Sec-2 Faridabad",
    image: "images/water.jpg",
    inProgress: false,
    startedAt: null,
    proofUploaded: false
  }
];

function loadComplaints() {
  const tbody = document.querySelector("#complaintTable tbody");
  tbody.innerHTML = "";

  complaints.forEach((c, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${c.name}</td>
      <td>${c.problem}</td>
      <td>${c.location}</td>

      <td>
        <img src="${c.image}" class="problem-img">
      </td>

      <!-- Satisfy Image -->
      <td>
        <input 
          type="file" 
          accept="image/*"
          onchange="onProofUpload(${index}, this)"
        >
      </td>

      <!-- ACTION -->
      <td>
        <div class="action-buttons">
          <button class="btn-progress"
            ${c.inProgress ? "disabled" : ""}
            onclick="startWork(${index})">
            ${c.inProgress ? "In Progress" : "Work In Progress"}
          </button>

          <button class="finish-btn"
            ${!c.inProgress || !c.proofUploaded ? "disabled" : ""}
            onclick="finishWork(${index})">
            Finish
          </button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// ================================
// Work In Progress
// ================================
function startWork(index) {
  const now = new Date();
  const date = now.toLocaleDateString();
  const time = now.toLocaleTimeString();

  complaints[index].inProgress = true;
  complaints[index].startedAt = `${date} ${time}`;

  alert(
    "📲 APP NOTIFICATION\n\n" +
    `Problem: ${complaints[index].problem}\n` +
    "Status: WORK IN PROGRESS 🛠️\n\n" +
    `Date: ${date}\nTime: ${time}`
  );

  loadComplaints();
}

// ================================
// Proof Image Upload
// ================================
function onProofUpload(index, input) {
  if (input.files && input.files.length > 0) {
    complaints[index].proofUploaded = true;
    loadComplaints(); // Finish enable ho jaayega
  }
}

// ================================
// Finish Work (GUARD ADDED)
// ================================
function finishWork(index) {
  if (!complaints[index].proofUploaded) {
    alert("⚠️ Please upload Satisfy Image before finishing the complaint.");
    return;
  }

  alert(
    "✅ WORK COMPLETED\n\n" +
    `Problem: ${complaints[index].problem}\n` +
    `Started At: ${complaints[index].startedAt}\n` +
    "Status: RESOLVED 🎉"
  );

  complaints.splice(index, 1);
  loadComplaints();
}

window.onload = loadComplaints;