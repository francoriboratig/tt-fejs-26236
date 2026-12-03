const loadProducts = () => {
  fetch("./res/cars.json")
    .then((res) => {
      return res.json();
    })
    .then((data) => showProducts(data));
};

const showProducts = (data) => {
  const cardContainer = document.getElementById("carCardContainer");

  data.forEach((element) => {
    const card = document.createElement("article");
    card.classList.add("carCard");

    const img = document.createElement("img");
    const name = document.createElement("h1");
    const color = document.createElement("h2");
    const button = document.createElement("button");
    button.classList.add("btn");
    const buttonIcon = document.createElement("i");

    img.src = element.imgurl;
    img.alt = element.name;

    name.textContent = element.name;

    color.textContent = element.color;

    button.textContent = "Agregar al Carrito";

    buttonIcon.classList.add("fa-solid", "fa-cart-shopping");
    buttonIcon.style = "color: white";

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(color);
    card.appendChild(button);
    button.appendChild(buttonIcon);
    cardContainer.appendChild(card);

    console.log(element.name + " loaded");
  });
};

document.addEventListener("DOMContentLoaded", loadProducts);
