// Student Number: 224009999

window.onload = function () {

  
    const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

    var cars = [

        {
            make: "Toyota",
            model: "GA-YN86-PRQDE",
            type: "Sedan",
            year: "1936",
            img: "cars/Toyota/toyota.jpg"
        },
        {
            make: "Toyota",
            model: "Corolla",
            type: "Sedan",
            year: "1966",
            img: "cars/Toyota/corolla.jpg"
        },

        {
            make: "Ford",
            model: "Cabriolet",
            type: "Hatch-back",
            year: "1929",
            img: "cars/Ford/ford-mustanf-1966.jpg"
        },
        {
            make: "Ford",
            model: "Ford-Mustang-Boss",
            type: "Sedan",
            year: "1969",
            img: "cars/Ford/ford1.jpg"
        },

        {
            make: "BMW",
            model: "BMW 1930",
            type: "Sedan",
            year: "1930",
            img: "cars/BMW/bmw1.jpg"
        },
        {
            make: "BMW",
            model: "BMW 1940",
            type: "Sedan",
            year: "1940",
            img: "cars/BMW/bmw2.jpg"
        },
        {
            make: "BMW",
            model: "BMW 1950",
            type: "Hatch-back",
            year: "1950",
            img: "cars/BMW/bmw3.jpg"
        },


        {
            make: "Audi",
            model: "Audi 1960",
            type: "Sedan",
            year: "1960",
            img: "cars/Audi/audi3.jpg"
        },

        {
            make: "VW",
            model: "VW 1930",
            type: "Hatch-back",
            year: "1930",
            img: "cars/VW/vw1.jpg"
        },
        {
            make: "VW",
            model: "VW 1950",
            type: "Sedan",
            year: "1950",
            img: "cars/VW/vw2.jpg"
        },

        {
            make: "Benz",
            model: "Benz 1940",
            type: "Sedan",
            year: "1940",
            img: "cars/Mercedes-Benz/benz1.jpg"
        }
    ];



    const makeList = document.getElementById("make-list");
    const guessBtn = document.getElementById("guess-btn");
    const carName = document.getElementById("car-name");
    const carType = document.getElementById("car-type");
    const carImg = document.getElementById("car-img");
    const correct = document.getElementById("correct");
    const total = document.getElementById("total");

    let currentCar = null;


    makes.forEach(function (make) {
        const option = document.createElement("option");
        option.value = make;
        option.textContent = make;
        makeList.appendChild(option);
    });


    function loadRandomCar() {

        const randomIndex = Math.floor(Math.random() * cars.length);
        currentCar = cars[randomIndex];


        carName.textContent = currentCar.model + " (" + currentCar.year + ")";
        carType.textContent = currentCar.type;
        carImg.src = currentCar.img;

        carImg.classList.remove("hidden");

        guessBtn.classList.remove("disabled");
        guessBtn.disabled = false;
    }


    guessBtn.onclick = function () {

        guessBtn.classList.add("disabled");
        guessBtn.disabled = true;

        const selectedMake = makeList.value;

        let correctCount = parseInt(correct.textContent);
        let totalCount = parseInt(total.textContent);

        if (selectedMake === currentCar.make) {
            correctCount++;
            correct.textContent = correctCount;
        }

        totalCount++;
        total.textContent = totalCount;

        loadRandomCar();
    };


    loadRandomCar();
};