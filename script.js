function convertTemp() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const unit = document.getElementById("unitSelect").value;
  const resultBox = document.getElementById("resultBox");

  if (isNaN(temp)) {
    resultBox.innerHTML = "❌ Please enter a valid number.";
    resultBox.style.color = "salmon";
    return;
  }

  let converted, resultText;

  if (unit === "C") {
    converted = (temp * 9/5) + 32;
    resultText = `${temp}°C = ${converted.toFixed(2)}°F`;
  } else {
    converted = (temp - 32) * 5/9;
    resultText = `${temp}°F = ${converted.toFixed(2)}°C`;
  }

  resultBox.innerHTML = `✅ ${resultText}`;
  resultBox.style.color = "lightgreen";
}
