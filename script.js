<script>
// ===== SEARCH FUNCTION =====
function searchTable() {
  let  = document.getElementById("searchInput").value.toLowerCase();
  let rows = document.querySelectorAll("tbody tr");

  rows.forEach(row => {
    let = row.innerText.toLowerCase()
    rowstyle.display = text.includes(input) ? "" : "none";
  });
}

// ===== SORT FUNCTION =====
function sortTable(n) {
  let table = document.getElementById("myTable");
  let rows = Array.from(table.rows).slice(1);
  let asc = table.getAttribute("data-sort") !== "asc";

  rows.sort((a, b) => {
    let x = a.cells[n].innerText.toLowerCase();
    let y = b.cells[n].innerText.toLowerCase();
    return asc ? x.localeCompare(y) : y.localeCompare(x);
  });

  table.setAttribute("data-sort", asc ? "asc" : "desc");

  rows.forEach(row => table.appendChild(row));
}

// ===== PAGINATION =====
let currentPage = 1;
let rowsPerPage = 5;

function showPage(page) {
  let rows = document.querySelectorAll("tbody tr");
  let start = (page - 1) * rowsPerPage;
  let end = start + rowsPerPage;

  rows.forEach((row, index) = {
    row.style.display = (index >= start && index < end) ? "" : "none";
  )};
}

function nextPage() {
  currentPage++;
  showPage(currentPage);
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    showPage(currentPage);
  }
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  showPage(1);
});
</script>   
