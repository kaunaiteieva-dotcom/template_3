document.addEventListener("DOMContentLoaded", function () {

    const forma = document.getElementById("mano-forma");
    const siustiBtn = document.getElementById("siusti-btn");
    const isvalytiBtn = document.getElementById("isvalyti-btn");

    const vardas = document.getElementById("vardas");
    const pavarde = document.getElementById("pavarde");
    const elpastas = document.getElementById("elpastas");
    const telefonas = document.getElementById("telefonas");
    const adresas = document.getElementById("adresas");

    const q1 = document.getElementById("q1");
    const q2 = document.getElementById("q2");
    const q3 = document.getElementById("q3");

    q1.addEventListener("input", () => document.getElementById("q1-val").innerText = q1.value);
    q2.addEventListener("input", () => document.getElementById("q2-val").innerText = q2.value);
    q3.addEventListener("input", () => document.getElementById("q3-val").innerText = q3.value);

    telefonas.addEventListener("input", function () {
        let digits = this.value.replace(/\D/g, '');

        if (digits.startsWith('370')) {
            digits = digits.substring(3);
        }

        digits = digits.substring(0, 8);

        if (digits.length > 0) {
            let formatted = "+370 ";
            if (digits.length > 3) {
                formatted += digits.substring(0, 3) + " " + digits.substring(3);
            } else {
                formatted += digits;
            }
            this.value = formatted;
        } else {
            this.value = "";
        }

        validateField(this, "telefonas");
        tikrintiForma();
    });

    function validateField(input, fieldName) {
        let value = input.value.trim();
        let errorMsg = document.getElementById("klaida-" + fieldName);
        let errorText = "";

        if (fieldName === "vardas" || fieldName === "pavarde") {
            if (value === "") {
                errorText = "Šis laukas yra privalomas.";
            } else if (!/^[a-zA-ZąčęėįšųūžĄČĘĖĮŠŲŪŽ\s]+$/.test(value)) {
                errorText = "Gali būti tik raidės.";
            }
        }
        else if (fieldName === "elpastas") {
            if (value === "") {
                errorText = "El. paštas yra privalomas.";
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                errorText = "Neteisingas el. pašto formatas.";
            }
        }
        else if (fieldName === "telefonas") {
            if (value === "") {
                errorText = "Telefono numeris yra privalomas.";
            } else if (value.length < 15) {
                errorText = "Įveskite pilną telefono numerį.";
            }
        }
        else if (fieldName === "adresas") {
            if (value === "") {
                errorText = "Adresas yra privalomas.";
            }
        }

        if (errorText !== "") {
            input.classList.add("invalid");
            errorMsg.innerText = errorText;
            errorMsg.style.display = "block";
        } else {
            input.classList.remove("invalid");
            errorMsg.innerText = "";
            errorMsg.style.display = "none";
        }
    }

    const laukai = [vardas, pavarde, elpastas, adresas];
    laukai.forEach(laukas => {
        laukas.addEventListener("input", function() {
            validateField(this, this.id);
            tikrintiForma();
        });
    });

    function tikrintiForma() {
        const turiKlaidu = document.querySelectorAll('.invalid').length > 0;

        let visiUzpildyti = true;
        laukai.forEach(l => { if (l.value.trim() === "") visiUzpildyti = false; });
        if (telefonas.value.trim() === "") visiUzpildyti = false;

        if (visiUzpildyti && !turiKlaidu) {
            siustiBtn.disabled = false;
            siustiBtn.style.opacity = "1";
        } else {
            siustiBtn.disabled = true;
            siustiBtn.style.opacity = "0.5";
        }
    }

    isvalytiBtn.addEventListener("click", function() {
        forma.reset();

        document.querySelectorAll('.error-msg').forEach(msg => msg.style.display = "none");
        document.querySelectorAll('.form-control').forEach(input => input.classList.remove("invalid"));

        document.getElementById("q1-val").innerText = "5";
        document.getElementById("q2-val").innerText = "5";
        document.getElementById("q3-val").innerText = "5";

        document.getElementById("rezultatai").style.display = "none";
        document.getElementById("rezultatu-sarasas").innerHTML = "";
        document.getElementById("vidurkio-rezultatas").innerText = "";

        tikrintiForma();
    });

    forma.addEventListener("submit", function (event) {
        event.preventDefault();

        const duomenys = {
            vardas: vardas.value,
            pavarde: pavarde.value,
            elpastas: elpastas.value,
            telefonas: telefonas.value,
            adresas: adresas.value,
            vertinimas1: parseInt(q1.value),
            vertinimas2: parseInt(q2.value),
            vertinimas3: parseInt(q3.value)
        };

        console.log("Formos duomenys:", duomenys);

        const vidurkis = (duomenys.vertinimas1 + duomenys.vertinimas2 + duomenys.vertinimas3) / 3;
        const suapvalintasVidurkis = vidurkis.toFixed(2);

        const rezultatuSarasas = document.getElementById("rezultatu-sarasas");
        rezultatuSarasas.innerHTML = `
            <li><strong>Vardas:</strong> ${duomenys.vardas}</li>
            <li><strong>Pavardė:</strong> ${duomenys.pavarde}</li>
            <li><strong>El. paštas:</strong> ${duomenys.elpastas}</li>
            <li><strong>Tel. Numeris:</strong> ${duomenys.telefonas}</li>
            <li><strong>Adresas:</strong> ${duomenys.adresas}</li>
        `;

        document.getElementById("vidurkio-rezultatas").innerText =
            `${duomenys.vardas} ${duomenys.pavarde}: ${suapvalintasVidurkis}`;

        document.getElementById("rezultatai").style.display = "block";
    });

});