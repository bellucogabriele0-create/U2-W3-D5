const getYearInFooter = function () {
  document.getElementById("year").innerText = new Date().getFullYear();
};
getYearInFooter();

const productsURL = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYzViNGY0YmQ0NzAwMTU4NWIyMTQiLCJpYXQiOjE3NjI1MTAyNjAsImV4cCI6MTc2MzcxOTg2MH0.yfYqQ5BJ8LLN7gT1Dubvfu4CUI2Ob7-hkFBwGxjidQE";

const getProducts = function () {
  fetch(productsURL, {
    headers: {
      Authorization: "Bearer " + token,
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("errore 1 IJS" + res.status);
      }
    })
    .then((productsArray) => {
      console.log("PRODOTTI:", productsArray);
      const row = document.getElementById("products-row");
      row.innerHTML = "";
      productsArray.forEach((product) => {
        row.innerHTML += `
          <div class="col">
            <div class="card h-100">
              <img src="${
                product.imageUrl ||
                "https://www.shutterstock.com/image-vector/no-sheep-symbol-allowed-vector-600w-2222854647.jpg"
              }" 
                   class="card-img-top" alt="${product.name}">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">${product.description}</p>
                <p class="card-text fw-bold">${product.price}€</p>
                <a href="./details.html?productId=${product._id}" 
                   class="btn btn-primary mt-auto">Dettagli pecora</a>
              </div>
            </div>
          </div>
        `;
      });
    })
    .catch((err) => {
      console.log("errore 2 IJS", err);
    });
};

getProducts();
