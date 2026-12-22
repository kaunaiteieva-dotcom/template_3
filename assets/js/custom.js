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

//12 Lab kompetencijos
(function () {
  const lenta = document.getElementById('kanban');
  if (!lenta) return; // kituose puslapiuose nieko nedaro

  const busenos = ['Planuojama', 'Mokomasi', 'Atlikta'];

  const pradiniai = [
    { pavadinimas: 'Kompozicija', busena: 'Atlikta', xp: 60 },
    { pavadinimas: 'Lightroom', busena: 'Atlikta', xp: 50 },
    { pavadinimas: 'Portretų fotografija', busena: 'Mokomasi', xp: 70 },
    { pavadinimas: 'Photoshop', busena: 'Mokomasi', xp: 40 },
    { pavadinimas: 'Procreate', busena: 'Mokomasi', xp: 25 },
    { pavadinimas: 'Studijos apšvietimas', busena: 'Planuojama', xp: 80 },
    { pavadinimas: 'Vaizdo montažas', busena: 'Planuojama', xp: 30 },
    { pavadinimas: 'Spalvų korekcija', busena: 'Planuojama', xp: 45 }
  ];

  const lygiai = [
    { lygis: 1, nuo: 0, iki: 50, rangas: 'Pradedantysis' },
    { lygis: 2, nuo: 50, iki: 150, rangas: 'Praktikantas' },
    { lygis: 3, nuo: 150, iki: 300, rangas: 'Specialistas' },
    { lygis: 4, nuo: 300, iki: 300, rangas: 'Profesionalas' }
  ];

  const pasiekimai = [
    { pavadinimas: 'Įgūdžių atradėjas', aprasas: 'Atlikti bent 1 įgūdį', salyga: function (a, l) { return a >= 1; } },
    { pavadinimas: 'Įgūdžių meistras', aprasas: 'Atlikti bent 4 įgūdžius', salyga: function (a, l) { return a >= 4; } },
    { pavadinimas: 'Įgūdžių ekspertas', aprasas: 'Pasiekti 4 lygį', salyga: function (a, l) { return l === 4; } }
  ];

  const saugota = localStorage.getItem('igudziai');
  const igudziai = saugota ? JSON.parse(saugota) : pradiniai;

  // 1 funkcija: nupiešia įgūdžių kortelių lentą 
  function piestiLenta() {
    lenta.innerHTML = '';
    busenos.forEach(function (busena) {
      const stulpelis = document.createElement('div');
      stulpelis.className = 'stulpelis';
      stulpelis.innerHTML = '<h4>' + busena + '</h4>';

      igudziai.forEach(function (igudis, nr) {
        if (igudis.busena !== busena) return;
        const kortele = document.createElement('div');
        kortele.className = 'kortele';
        kortele.innerHTML =
          '<strong>' + igudis.pavadinimas + '</strong>' +
          '<span>' + igudis.xp + ' XP</span>' +
          '<select class="form-select" data-nr="' + nr + '">' +
          busenos.map(function (b) {
            return '<option' + (b === igudis.busena ? ' selected' : '') + '>' + b + '</option>';
          }).join('') +
          '</select>';
        stulpelis.appendChild(kortele);
      });
      lenta.appendChild(stulpelis);
    });
  }

  // 2 funkcija: keičia ikonėlę pagal lygį
  function atnaujintiIkonele(lygis) {
    let failas;
    if (lygis === 1) {
      failas = 'lygis1.svg';
    } else if (lygis === 2) {
      failas = 'lygis2.svg';
    } else if (lygis === 3) {
      failas = 'lygis3.svg';
    } else {
      failas = 'lygis4.svg';
    }
    document.getElementById('ikonele').src = 'assets/img/' + failas;
  }

  // 3 funkcija: pasiekimai
  function atnaujintiPasiekimus(atlikta, lygis) {
    const dez = document.getElementById('pasiekimai');
    dez.innerHTML = '';
    pasiekimai.forEach(function (p) {
      const atrakintas = p.salyga(atlikta, lygis);
      const k = document.createElement('div');
      k.className = 'pasiekimas' + (atrakintas ? ' atrakintas' : '');
      k.innerHTML = (atrakintas ? '🏆 ' : '🔒 ') + '<strong>' + p.pavadinimas + '</strong><br>' + p.aprasas;
      dez.appendChild(k);
    });
  }

  // 4 funkcija: skaičiuoja XP, lygį, juostą, statistiką
  function perskaiciuoti() {
    const atlikti = igudziai.filter(function (i) { return i.busena === 'Atlikta'; });
    const xp = atlikti.reduce(function (suma, i) { return suma + i.xp; }, 0);

    let esamas = lygiai[0];
    lygiai.forEach(function (l) { if (xp >= l.nuo) esamas = l; });

    let procentai = 100; 
    if (esamas.lygis < 4) {
      procentai = (xp - esamas.nuo) / (esamas.iki - esamas.nuo) * 100;
    }

    document.getElementById('xp').textContent = 'Bendras XP: ' + xp;
    document.getElementById('rangas').textContent = 'Lygis ' + esamas.lygis + ': ' + esamas.rangas;
    document.getElementById('juostosVidus').style.width = procentai + '%';
    document.getElementById('statistika').textContent =
      'Įgūdžių: ' + igudziai.length + ' | Atlikta: ' + atlikti.length + ' | ' +
      Math.round(atlikti.length / igudziai.length * 100) + '%';

    atnaujintiIkonele(esamas.lygis);
    atnaujintiPasiekimus(atlikti.length, esamas.lygis);
  }

  function atnaujinti() {
    localStorage.setItem('igudziai', JSON.stringify(igudziai));
    piestiLenta();
    perskaiciuoti();
  }

  lenta.addEventListener('change', function (e) {
    igudziai[e.target.dataset.nr].busena = e.target.value;
    atnaujinti();
  });

  atnaujinti();
})();