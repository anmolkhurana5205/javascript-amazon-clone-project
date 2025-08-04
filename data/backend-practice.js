const xhr1 = new XMLHttpRequest();

xhr1.addEventListener('load', () => {
  console.log(xhr1.response);
});

xhr1.open('GET', 'https://supersimplebackend.dev');
xhr1.send();