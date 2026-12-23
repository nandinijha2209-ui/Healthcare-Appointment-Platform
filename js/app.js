// Load mock doctors on doctors.html and doctor-detail.html
const doctorList = document.getElementById("doctor-list");
const searchBox = document.getElementById("search-box");

if (doctorList) {
  let allDoctors = [];
  const render = (items) => {
    if (!items.length) {
      doctorList.innerHTML = '<div class="alert">No doctors match your search.</div>';
      return;
    }
    doctorList.innerHTML = items.map(d => `
      <div class="card">
        <h3>${d.name} - ${d.speciality}</h3>
        <p>Fee: Rs. ${d.fee} | Availability: ${d.availability}</p>
        <br />
        <a class="btn-secondary" href="doctor-detail.html?id=${d.id}">View Details</a>
        <a class="btn-primary" href="booking.html?doctorId=${d.id}">Book Appointment</a>
      </div>
    `).join("");
  };

  fetch("data/doctors.json")
    .then(r => r.json())
    .then(data => {
      allDoctors = data;
      render(allDoctors);
    })
    .catch(() => {
      doctorList.innerHTML = '<div class="alert">Open with Live Server to load data/doctors.json.</div>';
    });

  if (searchBox) {
    searchBox.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase();
      render(allDoctors.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.speciality.toLowerCase().includes(q)
      ));
    });
  }
}

const detailBox = document.getElementById("doctor-detail");
if (detailBox) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  fetch("data/doctors.json")
    .then(r => r.json())
    .then(data => {
      const doc = data.find(d => d.id === id) || data[0];
      detailBox.innerHTML = `
        <div class="card">
          <h3>${doc.name}</h3>
          <p><strong>Speciality:</strong> ${doc.speciality}</p>
          <p><strong>Consultation Fee:</strong> Rs. ${doc.fee}</p>
          <p><strong>Availability:</strong> ${doc.availability}</p>
          <br />
          <a class="btn-primary" href="booking.html?doctorId=${doc.id}">Book Appointment</a>
        </div>
      `;
    })
    .catch(() => {
      detailBox.innerHTML = '<div class="alert">Open with Live Server to load doctor details.</div>';
    });
}
