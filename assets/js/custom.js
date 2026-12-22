document.querySelectorAll('input[type="range"]').forEach(function (s) {
  s.addEventListener('input', function () {
    s.nextElementSibling.value = s.value;
  });
});
