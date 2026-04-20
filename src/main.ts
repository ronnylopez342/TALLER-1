import type { Serie } from "./serie";

import { series } from "./data.js";

function createSerieTr(serie: Serie): HTMLTableRowElement {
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

function renderSeriesInTable(series: Serie[]): void {
    const tableBody = document.getElementById("tablaSeries") as HTMLTableSectionElement;
    series.forEach(serie => {
        tableBody.appendChild(createSerieTr(serie));
    });
}

function calculateAverageSeasons(series: Serie[]): number {
    const totalSeasons = series.reduce((total, serie) => total + serie.seasons, 0);
    return totalSeasons / series.length;
}

function renderAverageSeasons(series: Serie[]): void {
    const averageSeasons = calculateAverageSeasons(series);
    const averageSeasonsElement = document.getElementById("averageSeasons") as HTMLParagraphElement;
    averageSeasonsElement.textContent = `Seasons average: ${Math.round(averageSeasons)}`;
}


function main(): void {
renderSeriesInTable(series);
renderAverageSeasons(series);

}

main();