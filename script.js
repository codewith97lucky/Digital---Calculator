const display = document.getElementById('display');
const clickSound = document.getElementById('clickSound');
const successSound = document.getElementById('successSound');

let currentInput = '0';

function updateDisplay() {
  display.textContent = currentInput;
}

function playSound(type) {
  const sound = type === 'success' ? successSound : clickSound;
  sound.currentTime = 0;
  sound.play();
}

function vibrate(ms) {
  if (navigator.vibrate) {
    navigator.vibrate(ms);
  }
}

document.querySelectorAll('.buttons button').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.value;
    playSound("click");
    vibrate(30);

    if (value === "C") {
      currentInput = "0";
    } else if (value === "=") {
      try {
        currentInput = eval(currentInput).toString();
        playSound("success");
        vibrate(100);
      } catch {
        currentInput = "Error";
      }
    } else if (value === "±") {
      currentInput = (parseFloat(currentInput) * -1).toString();
    } else if (value === "%") {
      currentInput = (parseFloat(currentInput) / 100).toString();
    } else {
      if (currentInput === "0" && value !== ".") {
        currentInput = value;
      } else {
        currentInput += value;
      }
    }
    updateDisplay();
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    if (currentInput === "0") currentInput = key;
    else currentInput += key;
    playSound("click");
    vibrate(20);
  } else if (key === "Enter") {
    try {
      currentInput = eval(currentInput).toString();
      playSound("success");
      vibrate(100);
    } catch {
      currentInput = "Error";
    }
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1) || "0";
  } else if (key.toLowerCase() === "c") {
    currentInput = "0";
  }
  updateDisplay();
});

updateDisplay();
