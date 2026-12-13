// Palaukiame, kol visas HTML dokumentas bus pilnai užkrautas
document.addEventListener("DOMContentLoaded", function () {

    // --- 1. ELEMENTŲ PASIRINKIMAS ---
    const forma = document.getElementById("mano-forma");
    const siustiBtn = document.getElementById("siusti-btn");
    const privalomiLaukai = forma.querySelectorAll("input[required]");
    
    // Slankiklių (klausimų) elementai
    const q1 = document.getElementById("q1");
    const q2 = document.getElementById("q2");
    const q3 = document.getElementById("q3");

    // --- 2. SLANKIKLIŲ REIKŠMIŲ ATNAUJINIMAS ---
    // Kai vartotojas judina slankiklį, šalia jo atsinaujina skaičius
    q1.addEventListener("input", () => document.getElementById("q1-val").innerText = q1.value);
    q2.addEventListener("input", () => document.getElementById("q2-val").innerText = q2.value);
    q3.addEventListener("input", () => document.getElementById("q3-val").innerText = q3.value);

    // --- 3. MYGTUKO AKTYVAVIMO FUNKCIJA (6 punktas) ---
    // Ši funkcija tikrina, ar visi laukai užpildyti. Jei taip - įjungia mygtuką.
    function tikrintiForma() {
        let visiUzpildyti = true;

        privalomiLaukai.forEach(laukas => {
            // Tikriname, ar laukas nėra tuščias (pašaliname nereikalingus tarpus)
            if (laukas.value.trim() === "") {
                visiUzpildyti = false;
            }
        });

        // Jei visi laukai užpildyti, nuimame 'disabled' savybę
        if (visiUzpildyti) {
            siustiBtn.disabled = false;
            siustiBtn.style.opacity = "1"; // Vizualiai padarome ryškų
        } else {
            siustiBtn.disabled = true;
            siustiBtn.style.opacity = "0.5"; // Vizualiai padarome blankų
        }
    }

    // Pridedame įvykių klausytojus (event listener) kiekvienam privalomam laukui.
    // Kiekvieną kartą įvedus simbolį, bus tikrinama forma.
    privalomiLaukai.forEach(laukas => {
        laukas.addEventListener("input", tikrintiForma);
    });

    // Iškart užkrovus puslapiui, patikriname formos būseną (kad mygtukas būtų neaktyvus)
    tikrintiForma();

    // --- 4. FORMOS PATEIKIMO APDOROJIMAS (4 ir 5 punktai) ---
    forma.addEventListener("submit", function (event) {
        // 4a. Sustabdome numatytąjį formos veikimą (puslapis nepersikraus)
        event.preventDefault();

        // 4b. Surenkame duomenis iš visų laukų į JavaScript objektą
        const duomenys = {
            vardas: document.getElementById("vardas").value,
            pavarde: document.getElementById("pavarde").value,
            elpastas: document.getElementById("elpastas").value,
            telefonas: document.getElementById("telefonas").value,
            adresas: document.getElementById("adresas").value,
            // Slankiklių reikšmes paverčiame į sveikus skaičius (integer)
            vertinimas1: parseInt(q1.value),
            vertinimas2: parseInt(q2.value),
            vertinimas3: parseInt(q3.value)
        };

        // 4c. Išvedame sukurtą objektą į naršyklės konsolę
        console.log("Išsaugoti formos duomenys:", duomenys);

        // 5. Apskaičiuojame trijų klausimų vidurkį
        const vidurkis = (duomenys.vertinimas1 + duomenys.vertinimas2 + duomenys.vertinimas3) / 3;
        const suapvalintasVidurkis = vidurkis.toFixed(2); // Paliekame 2 skaičius po kablelio

        // 4d. Pavaizduojame duomenis svetainėje formos apačioje
        const rezultatuSarasas = document.getElementById("rezultatu-sarasas");
        
        // Naudojame šablonines eilutes (Template Literals), kad gražiai suformuotume HTML
        rezultatuSarasas.innerHTML = `
            <li><strong>Vardas:</strong> ${duomenys.vardas}</li>
            <li><strong>Pavardė:</strong> ${duomenys.pavarde}</li>
            <li><strong>El. paštas:</strong> ${duomenys.elpastas}</li>
            <li><strong>Tel. Numeris:</strong> ${duomenys.telefonas}</li>
            <li><strong>Adresas:</strong> ${duomenys.adresas}</li>
            <li><strong>Vertinimai (1-10):</strong> ${duomenys.vertinimas1}, ${duomenys.vertinimas2}, ${duomenys.vertinimas3}</li>
        `;

        // Pavaizduojame vidurkį nurodytu formatu: "Vardas Pavardė: vidurkis"
        document.getElementById("vidurkio-rezultatas").innerText = 
            `${duomenys.vardas} ${duomenys.pavarde}: ${suapvalintasVidurkis}`;

        // Parodome paslėptą rezultatų bloką
        document.getElementById("rezultatai").style.display = "block";
    });

});