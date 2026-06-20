const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);

    const results = document.querySelector("#results");
    const message = document.querySelector("#message");

    if (isNaN(height) || height <= 0) {
        results.innerHTML = "";
        message.innerHTML = "Please enter a valid height";
    }

    else if (isNaN(weight) || weight <= 0) {
        results.innerHTML = "";
        message.innerHTML = "Please enter a valid weight";
    }

    else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);

        results.innerHTML = `Your BMI is ${bmi}`;

        if (bmi < 18.6) {
            message.innerHTML = "🔵 You are Underweight";
        }
        else if (bmi <= 24.9) {
            message.innerHTML = "🟢 You are in the Normal Range";
        }
        else {
            message.innerHTML = "🔴 You are Overweight";
        }
    }
});