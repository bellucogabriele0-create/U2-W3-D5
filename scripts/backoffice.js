const getYearInFooter = function () {
  document.getElementById("year").innerText = new Date().getFullYear();
};
getYearInFooter();

const productsURL = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYzViNGY0YmQ0NzAwMTU4NWIyMTQiLCJpYXQiOjE3NjI1MTAyNjAsImV4cCI6MTc2MzcxOTg2MH0.yfYqQ5BJ8LLN7gT1Dubvfu4CUI2Ob7-hkFBwGxjidQE";

const urlParams = new URLSearchParams(location.search);
const id = urlParams.get("productId");

if (id) {
  fetch(productsURL + id, {
    headers: { Authorization: "Bearer " + token },
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("name").value = data.name;
      document.getElementById("description").value = data.description;
      document.getElementById("price").value = data.price;
      document.getElementById("brand").value = data.brand;
      document.getElementById("imageUrl").value = data.imageUrl;
    })
    .catch((err) => console.log("Errore 1 BOJS", err));
}

class SheepProduct {
  constructor(_name, _description, _price, _brand, _imageUrl) {
    this.name = _name;
    this.description = _description;
    this.price = _price;
    this.brand = _brand;
    this.imageUrl = _imageUrl;
  }
}

const form = document.getElementById("product-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;
  const price = document.getElementById("price").value;
  const brand = document.getElementById("brand").value;
  const imageUrl = document.getElementById("imageUrl").value;

  const newProduct = new SheepProduct(
    name,
    description,
    price,
    brand,
    imageUrl
  );

  let method = id ? "PUT" : "POST";
  let finalUrl = id ? productsURL + id : productsURL;

  fetch(finalUrl, {
    method: method,
    body: JSON.stringify(newProduct),
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
  })
    .then((res) => {
      if (res.ok) {
        alert("Pecora salvata con successo!");
        form.reset();
        location.assign("./index.html");
      } else {
        throw new Error("errore  2 BOJS " + res.status);
      }
    })
    .catch((err) => console.log(err));
});
