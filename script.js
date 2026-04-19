// ELEMENTS
const wardName = document.getElementById("wardName");
const wardType = document.getElementById("wardType");
const capacity = document.getElementById("capacity");

const patient = document.getElementById("patient");
const wardSelect = document.getElementById("wardSelect");
const list = document.getElementById("list");

const addWardBtn = document.getElementById("addWardBtn");
const assignBtn = document.getElementById("assignBtn");

// DATA STORAGE
let wards = JSON.parse(localStorage.getItem("wards")) || [];

// ADD WARD
function addWard() {
    let name = wardName.value.trim();
    let type = wardType.value.trim();
    let cap = parseInt(capacity.value);

    if (!name || !type || !cap) {
        alert("Please complete ward details!");
        return;
    }

    // prevent duplicate ward name
    let exists = wards.some(w => w.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        alert("Ward already exists!");
        return;
    }

    wards.push({
        name,
        type,
        capacity: cap,
        occupied: 0,
        patients: []
    });

    saveData();
    clearInputs();
    updateDropdown();
    display();
}

// ASSIGN BED
function assignBed() {
    let p = patient.value.trim();
    let wName = wardSelect.value;

    if (!p || !wName) {
        alert("Complete patient and ward selection!");
        return;
    }

    let ward = wards.find(w => w.name === wName);

    if (!ward) return;

    if (ward.occupied >= ward.capacity) {
        alert("Ward is FULL!");
        return;
    }

    ward.patients.push(p);
    ward.occupied++;

    saveData();
    patient.value = "";
    display();
}

// DISCHARGE PATIENT
function dischargePatient(wIndex, pIndex) {
    wards[wIndex].patients.splice(pIndex, 1);
    wards[wIndex].occupied--;

    saveData();
    display();
}

// DISPLAY DATA (MODULE 3 CORE)
function display() {
    list.innerHTML = "";

    let totalOccupied = 0;
    let totalCapacity = 0;

    wards.forEach((w, i) => {

        let vacant = w.capacity - w.occupied;

        totalOccupied += w.occupied;
        totalCapacity += w.capacity;

        let status = vacant > 0 ? "AVAILABLE" : "FULL";

        let patientsHTML = w.patients.length > 0
            ? w.patients.map((p, j) => `
                ${p}
                <button class="small-btn" onclick="dischargePatient(${i},${j})">Discharge</button><br>
            `).join("")
            : "No patients";

        list.innerHTML += `
        <li>
            <b>${w.name}</b> (${w.type})<br>
            Capacity: ${w.capacity}<br>
            Occupied: ${w.occupied}<br>
            Vacant: ${vacant}<br>
            Status: ${status}<br><br>

            Patients:<br>
            ${patientsHTML}
        </li>
        `;
    });

    // optional summary (MODULE requirement enhancement)
    list.innerHTML += `
        <li>
            <b>SUMMARY</b><br>
            Total Capacity: ${totalCapacity}<br>
            Total Occupied: ${totalOccupied}<br>
            Total Vacant: ${totalCapacity - totalOccupied}
        </li>
    `;
}

// DROPDOWN
function updateDropdown() {
    wardSelect.innerHTML = `<option value="">Select Ward</option>`;

    wards.forEach(w => {
        wardSelect.innerHTML += `<option value="${w.name}">${w.name}</option>`;
    });
}

// SAVE
function saveData() {
    localStorage.setItem("wards", JSON.stringify(wards));
}

// CLEAR INPUTS
function clearInputs() {
    wardName.value = "";
    wardType.value = "";
    capacity.value = "";
}

// EVENTS
addWardBtn.addEventListener("click", addWard);
assignBtn.addEventListener("click", assignBed);

// INIT
updateDropdown();
display();
wardName.focus();