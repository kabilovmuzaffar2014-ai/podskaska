// const students = [

// ]
// const search = document.getElementById('nav_mini')
// const result = document.getElementById('nav_soz')

// search.addEventListener('input', (e) => {
//     const filtered = students.filter(student =>
//         student.toLocaleLowerCase().includes(e.target.value.toLocaleLowerCase())

//     )
//     result.innerHTML = filtered.map(student =>
//         `<p>${student}<p>`
//     ).join('')
// })



// let input = document.getElementById("searchInput");
// let btn = document.getElementById("searchBtn");
// let result = document.getElementById("result");

// btn.onclick = () => {
//     let search = input.value.toLowerCase();

//     if (search === "mars rug") {
//         result.textContent = "Mars rug topildi!";
//     } else if (search === "smart watch") {
//         result.textContent = "Smart watch topildi!";
//     } else if (search === "airpods") {
//         result.textContent = "Airpods topildi!";
//     } else {
//         result.textContent = "Bunday mahsulot topilmadi!";
//     }
// };



// const students = [






const products = [
    "Mars rug",
    "Keyboard sticker",
    "Smart watch",
    "Wireless keyboard",
    "Mouse",
    "Airpods",
    "Powerbank",
    "USB flash drive",
    "Smartphone",
    "Playstation 5",
    "Yandex Station",
    "Planshet Samsung"
];

const search = document.getElementById("search");
const suggestions = document.getElementById("suggestions");

search.addEventListener("input", () => {
    let value = search.value.toLowerCase();

    suggestions.innerHTML = "";

    if (value === "") return;

    products.forEach(product => {
        if (product.toLowerCase().includes(value)) {
            let div = document.createElement("div");
            div.classList.add("item");
            div.textContent = product;

            div.onclick = () => {
                search.value = product;
                suggestions.innerHTML = "";
            };

            suggestions.appendChild(div);
        }
    });
});