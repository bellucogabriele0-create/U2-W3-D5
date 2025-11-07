const getYearInFooter = function () {
  document.getElementById("year").innerText = new Date().getFullYear();
};
getYearInFooter();

const productsURL = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYzViNGY0YmQ0NzAwMTU4NWIyMTQiLCJpYXQiOjE3NjI1MTAyNjAsImV4cCI6MTc2MzcxOTg2MH0.yfYqQ5BJ8LLN7gT1Dubvfu4CUI2Ob7-hkFBwGxjidQE";

const params = new URLSearchParams(location.search);
const id = params.get("productId");

const getDetails = function () {
  fetch(productsURL + id, {
    headers: { Authorization: "Bearer " + token },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("errore 1 DJS " + res.status);
      }
    })
    .then((data) => {
      document.getElementById("image").src =
        data.imageUrl || "https://placekitten.com/600/400";
      document.getElementById("name").innerText = data.name;
      document.getElementById("description").innerText = data.description;
      document.getElementById("price").innerText = data.price + " €";
      document.getElementById("brand").innerText = "Razza: " + data.brand;
    })
    .catch((err) => console.log("errore 2 DJS ", err));
};
getDetails();

document.getElementById("delete-btn").addEventListener("click", function () {
  fetch(productsURL + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  })
    .then((res) => {
      if (res.ok) {
        alert("Pecora eliminata");
        location.assign("./index.html");
      } else {
        throw new Error("errore 3 DJS " + res.status);
      }
    })
    .catch((err) => console.log("errore 4 DJS ", +err));
});

document.getElementById("edit-btn").addEventListener("click", function () {
  location.assign("./backoffice.html?productId=" + id);
});
