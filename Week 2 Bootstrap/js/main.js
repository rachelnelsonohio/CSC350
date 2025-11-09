// JSON favorite singers
const singers = [
  {
    name: "Dave Gahan",
    dob: "1962-05-09",
    songs: ["Enjoy the Silence", "Just Can't Get Enough"],
    hometown: "Basildon, Essex",
  },
  {
    name: "Trent Reznor",
    dob: "1965-05-17",
    songs: ["Closer, Hurt"],
    hometown: "Mercer, Pennsylvannia",
  },
  {
    name: "Phil Collins",
    dob: "1951-01-30",
    songs: ["Sussudio, Another Day in Paradise"],
    hometown: "London, England",
  },
  {
    name: "Robert Smith",
    dob: "1959-04-21",
    songs: ["Just Like Heaven", "Pictures of You"],
    hometown: "Blackpool, England",
  },
];

// mm/dd/yyyy
function formatDOB(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

// table
function populateTable() {
  const tbody = document.getElementById("singers-body");
  if (!tbody) return;

  const data = [...singers].sort((a, b) => a.name.localeCompare(b.name));

  data.forEach((s) => {
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.textContent = s.name;
    nameTd.className = "fw-medium";

    const dobTd = document.createElement("td");
    dobTd.textContent = formatDOB(s.dob);

    const songsTd = document.createElement("td");
    songsTd.textContent = s.songs.join(", ");

    const hometownTd = document.createElement("td");
    hometownTd.textContent = s.hometown;

    tr.append(nameTd, dobTd, songsTd, hometownTd);
    tbody.appendChild(tr);
  });

  const count = document.getElementById("count");
  if (count) count.textContent = `${data.length} singers total`;
}

document.addEventListener("DOMContentLoaded", populateTable);
