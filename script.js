const form = document.getElementById("fibonacciForm");
const termsInput = document.getElementById("terms");
const result = document.getElementById("result");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const numberOfTerms = Number(termsInput.value);

  // Check that the user entered a whole number from 1 to 1000.
  if (
    !Number.isInteger(numberOfTerms) ||
    numberOfTerms < 1 ||
    numberOfTerms > 1000
  ) {
    message.textContent = "Please enter a whole number between 1 and 1000.";
    result.textContent = "Your series will appear here.";
    return;
  }

  message.textContent = "";

  // BigInt lets JavaScript calculate large Fibonacci numbers accurately.
  let first = 0n;
  let second = 1n;
  const series = [];

  for (let i = 0; i < numberOfTerms; i++) {
    series.push(first.toString());

    const next = first + second;
    first = second;
    second = next;
  }

  result.textContent = series.join(", ");
});
