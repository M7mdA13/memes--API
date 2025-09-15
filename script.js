function validateForm() {
  const input = document.getElementById("numberInput").value;
  const number = parseInt(input, 10);
  if (isNaN(number) || number < 0 || number > 99) {
    let htmlContent = `<h2 class="text-danger">Please enter a valid number between 0 and 99.</h2>`;
    document.querySelector(".content").innerHTML = htmlContent;
    document.getElementById("numberInput").value = "";
    return false;
  }
  fetchMeme(input);
  return false;
}

function fetchMeme(number) {
  fetch(`https://api.imgflip.com/get_memes`)
    .then((res) => res.json())
    .then((data) => {
      let image = data.data.memes[number];
      let htmlContent = `<h2 class="text-warning">${image.name}</h2>
                         <img class="img-fluid rounded" src="${image.url}" alt="${image.name}"/>`;
      document.querySelector(".content").innerHTML = htmlContent;
      document.getElementById("numberInput").value = "";
    });
}
