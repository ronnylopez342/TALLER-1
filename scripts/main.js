import { series } from "./data.js";
function createSerieTr(serie) {
    const tr = document.createElement("tr");
    tr.classList.add("table-light");
    tr.innerHTML = `
        <th scope="row">${serie.id}</th>
        <td><a href="${serie.link}" class="text-decoration-none">${serie.name}</a></td>
        <td>${serie.channel}</td>
        <td>${serie.seasons}</td>
    `;
    return tr;
}
function renderSeriesInTable(series) {
    const tableBody = document.getElementById("tablaSeries");
    series.forEach(serie => {
        tableBody.appendChild(createSerieTr(serie));
    });
}
function calculateAverageSeasons(series) {
    const totalSeasons = series.reduce((total, serie) => total + serie.seasons, 0);
    return totalSeasons / series.length;
}
function renderAverageSeasons(series) {
    const averageSeasons = calculateAverageSeasons(series);
    const averageSeasonsElement = document.getElementById("averageSeasons");
    averageSeasonsElement.textContent = `Seasons average: ${Math.round(averageSeasons)}`;
}
function main() {
    renderSeriesInTable(series);
    renderAverageSeasons(series);
}
main();
//# sourceMappingURL=main.js.map