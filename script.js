document.getElementById("calcBtn").addEventListener("click", calculateBMI);

function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const heightCm = parseFloat(document.getElementById("height").value);
  const result = document.getElementById("result");
  const bar = document.getElementById("bmiBar");
  const label = document.getElementById("bmiLabel");

  const animationBox = document.getElementById("animationBox");
  const animationImg = document.getElementById("bmiAnimation");
  const animationText = document.getElementById("animationText");

  if (isNaN(weight) || isNaN(heightCm)) {
    showError("Please enter valid numbers");
    animationBox.classList.add("hidden");
    return;
  }

  if (weight < 1) {
    showError("Weight must be at least 1 kg");
    animationBox.classList.add("hidden");
    return;
  }

  if (heightCm < 30) {
    showError("Height must be at least 30 cm");
    animationBox.classList.add("hidden");
    return;
  }

  const height = heightCm / 100;
  const bmi = (weight / (height * height)).toFixed(2);

  const minWeight = 18.5 * height * height;
  const maxWeight = 24.9 * height * height;

  let status = "";
  let color = "";
  let barColor = "";
  let extraInfo = "";
  let animationSrc = "";
  let animationMsg = "";

  if (bmi < 18.5) {
    status = "Underweight";
    color = "text-yellow-500";
    barColor = "bg-yellow-400";
    const gain = (minWeight - weight).toFixed(1);
    extraInfo = `You should gain about ${gain} kg to reach normal weight.`;

    animationSrc = "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif";
    animationMsg = "Time to eat well and build strength 🍽️";
  } 
  else if (bmi <= 24.9) {
    status = "Normal weight";
    color = "text-green-500";
    barColor = "bg-green-500";
    extraInfo = `You are in the healthy range (${minWeight.toFixed(1)}–${maxWeight.toFixed(1)} kg).`;

    animationSrc = "https://media.giphy.com/media/111ebonMs90YLu/giphy.gif";
    animationMsg = "wah wah ! Gym ke paisa bacha liye  🎉";
  } 
  else if (bmi <= 29.9) {
    status = "Overweight";
    color = "text-teal-500";
    barColor = "bg-blue-500";
    const lose = (weight - maxWeight).toFixed(1);
    extraInfo = `You should lose about ${lose} kg to reach normal weight.`;

    animationSrc = "https://media.giphy.com/media/l0MYEqEzwMWFCg8rm/giphy.gif";
    animationMsg = "Thora sa jogging  kara karo yaar🏃";
  } 
  else {
    status = "Obese";
    color = "text-red-500";
    barColor = "bg-red-600";
    const lose = (weight - maxWeight).toFixed(1);
    extraInfo = `You should lose about ${lose} kg to reach normal weight.`;

    animationSrc = "https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif";
    animationMsg = "khana kam khaya karo yaar aur kitna khana hain🍇";
  }

  result.innerHTML = `
    <div>BMI: ${bmi} (${status})</div>
    <div class="text-sm mt-1">${extraInfo}</div>
  `;
  result.className = `mt-5 text-lg font-semibold ${color}`;

  // Progress bar
  const maxBMI = 40;
  const percentage = Math.min((bmi / maxBMI) * 100, 100);
  bar.style.width = percentage + "%";
  bar.className = `h-4 rounded-full transition-all duration-500 ${barColor}`;

  label.innerText = "Normal BMI range: 18.5 – 24.9";

  // Show animation
  animationImg.src = animationSrc;
  animationText.innerText = animationMsg;
  animationBox.classList.remove("hidden");
}

function showError(msg) {
  const result = document.getElementById("result");
  const bar = document.getElementById("bmiBar");
  const label = document.getElementById("bmiLabel");

  result.innerText = msg;
  result.className = "mt-5 text-red-500 font-semibold";
  bar.style.width = "0%";
  label.innerText = "";
}
