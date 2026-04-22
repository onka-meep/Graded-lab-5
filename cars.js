const cars = [
{name: "GERMAN SALOON", type: "sedan", img: "vw.jpg", make:"vw"},
{name: "BIG GERMAN", type: "SUV", img: "bmw.jpg", make:"bmw"},
{name: "SMALL GERMAN", type: "hatchback", img: "audi.jpg", make:"audi"},
{name: "AMERICA!", type: "truck", img: "ford.jpg", make:"ford"},
{name: "LUXURY", type: "SUV", img: "benz.jpg", make:"benz"},
{name: "RELIABLE", type: "hatchback", img: "toyota.jpg", make:"toyota"},
];

let correct = 0;
let total = 0;
let currentCar = null;

//drop down menu
const makeList = document.getElementById("make-list");
["vw", "bmw", "audi", "ford", "benz", "toyota"].forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeList.appendChild(option);
});
//choosing random vehicle
function getRandomCar() {
    return cars[Math.floor(Math.random() * cars.length)];
}
//Showing the image and name of the vehicle
function showCar(car) {
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("car-type").textContent = car.type;
    const img = document.getElementById("car-img");
    img.src = car.img; 
    img.classList.remove("hidden");
}

function startGame() {
    currentCar = getRandomCar();
    showCar(currentCar);
    document.getElementById("guess-btn").classList.remove("disabled");   
}
startGame();

document.getElementById("guess-btn").addEventListener("click", () => {
    const guess = makeList.value;
    total++;
    if (guess.toLowerCase() === currentCar.make.toLowerCase()) {
        correct++;
    }
    document.getElementById("correct").textContent = correct;
    document.getElementById("total").textContent = total;

    currentCar = getRandomCar();
    showCar(currentCar);
});