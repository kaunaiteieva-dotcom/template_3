// Slankiklių skaičiai
document.querySelectorAll('input[type="range"]').forEach(function (s) {
  s.addEventListener('input', function () {
    s.nextElementSibling.value = s.value;
  });
});

const forma = document.querySelector('.contact form');
const rezultatas = document.getElementById('rezultatas');

// Formos pateikimas
if (forma) {
  forma.addEventListener('submit', function (e) {
    e.preventDefault(); //neperkrauna puslapio

    const duomenys = {
      vardas: forma.vardas.value,
      pavarde: forma.pavarde.value,
      pastas: forma.pastas.value,
      telefonas: forma.telefonas.value,
      adresas: forma.adresas.value,
      dizainas: forma.q1.value,
      aiskumas: forma.q2.value,
      ispudis: forma.q3.value
    };

    console.log(duomenys);

    rezultatas.style.whiteSpace = 'pre-line';
    rezultatas.textContent =
      'Vardas: ' + duomenys.vardas + '\n' +
      'Pavardė: ' + duomenys.pavarde + '\n' +
      'El. paštas: ' + duomenys.pastas + '\n' +
      'Tel. Numeris: ' + duomenys.telefonas + '\n' +
      'Adresas: ' + duomenys.adresas + '\n' +
      'Dizainas: ' + duomenys.dizainas + '\n' +
      'Aiškumas: ' + duomenys.aiskumas + '\n' +
      'Bendras įspūdis: ' + duomenys.ispudis;

    const vidurkis = (Number(duomenys.dizainas) + Number(duomenys.aiskumas) + Number(duomenys.ispudis)) / 3;
    rezultatas.textContent += '\n\n' + duomenys.vardas + ' ' + duomenys.pavarde + ': ' + vidurkis.toFixed(1);
  });
}

// Telefono numerio formatavimas
if (forma) {
  forma.telefonas.addEventListener('input', function () {
    let skaitmenys = this.value.replace(/\D/g, ''); // paliekami tik skaitmenys

    if (skaitmenys.startsWith('370')) {
      skaitmenys = skaitmenys.slice(3);              // pašalinamas kodas 370
    }
    skaitmenys = skaitmenys.slice(0, 8);             // ilgis: 8 skaitmenys po +370

    let numeris = '';
    if (skaitmenys.length > 0) {
      numeris = '+370 ' + skaitmenys.slice(0, 3);
    }
    if (skaitmenys.length > 3) {
      numeris += ' ' + skaitmenys.slice(3);
    }
    this.value = numeris;
  });
}

// Validacija realiu laiku
if (forma) {
  const mygtukas = forma.querySelector('button[type="submit"]');
  const laukai = forma.querySelectorAll('input');

  // Grąžina klaidos tekstą 
  function gautiKlaida(laukas) {
    const reiksme = laukas.value.trim();
    const vardas = laukas.name;

    if (reiksme === '') {
      return 'Laukas privalomas';
    }
    if ((vardas === 'vardas' || vardas === 'pavarde') && !/^\p{L}+$/u.test(reiksme)) {
      return 'Leidžiamos tik raidės';
    }
    if (vardas === 'pastas' && !/^\S+@\S+\.\S+$/.test(reiksme)) {
      return 'Neteisingas el. pašto formatas';
    }
    if (vardas === 'telefonas' && !/^\+370 6\d\d \d{5}$/.test(reiksme)) {
      return 'Formatas: +370 6xx xxxxx';
    }
    if (laukas.type === 'range' && (reiksme < 1 || reiksme > 10)) {
      return 'Vertė turi būti nuo 1 iki 10';
    }
    return '';
  }

  // Parodo klaidą po lauku 
  function rodytiKlaida(laukas) {
    const klaida = gautiKlaida(laukas);
    let zinute = laukas.parentElement.querySelector('.klaida');

    if (!zinute) {
      zinute = document.createElement('div');
      zinute.className = 'klaida';
      laukas.parentElement.appendChild(zinute);
    }

    zinute.textContent = klaida;
    laukas.classList.toggle('neteisingas', klaida !== '');
  }

  // Mygtukas neaktyvus, jei bent vienas laukas turi klaidą
  function atnaujintiMygtuka() {
    let yraKlaidu = false;
    laukai.forEach(function (laukas) {
      if (gautiKlaida(laukas) !== '') {
        yraKlaidu = true;
      }
    });
    mygtukas.disabled = yraKlaidu;
  }

  mygtukas.disabled = true;

  laukai.forEach(function (laukas) {
    laukas.addEventListener('input', function () {
      rodytiKlaida(laukas);
      atnaujintiMygtuka();
    });
  });

  //forma grąžinama į pradinę būseną
  document.getElementById('isvalyti').addEventListener('click', function () {
    forma.reset();                       // išvalo visus laukus
    rezultatas.textContent = '';         // išvalo duomenis ir vidurkį

    forma.querySelectorAll('.klaida').forEach(function (k) {
      k.textContent = '';                // išvalo klaidų tekstus
    });
    forma.querySelectorAll('.neteisingas').forEach(function (l) {
      l.classList.remove('neteisingas'); // pašalina raudonus rėmelius
    });
    forma.querySelectorAll('output').forEach(function (o) {
      o.value = 5;                       // slankiklių skaičiai atgal į 5
    });

    mygtukas.disabled = true;            // "Siųsti" vėl neaktyvus
  });
}