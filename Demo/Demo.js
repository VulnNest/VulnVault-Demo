const input = document.querySelector("#user-input");
const output = document.querySelector("#output");

document.querySelector("#run-button").addEventListener("click", () => {
  const value = input.value.trim();

  output.textContent = value
    ? `You entered: ${value}`
    : "Enter something first.";
});

document.querySelector("#clear-button").addEventListener("click", () => {
  input.value = "";
  output.textContent = "Output will appear here.";
  input.focus();
});
