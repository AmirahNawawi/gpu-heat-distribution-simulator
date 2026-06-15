function calculate() {
  let top = Number(document.getElementById("top").value);
  let bottom = Number(document.getElementById("bottom").value);
  let left = Number(document.getElementById("left").value);
  let right = Number(document.getElementById("right").value);

  if (isNaN(top) || isNaN(bottom) || isNaN(left) || isNaN(right)) {
    alert("Fill all values properly");
    return;
  }

  // update diagram
  document.getElementById("topDisplay1").innerText = `${top}°`;
  document.getElementById("topDisplay2").innerText = `${top}°`;

  document.getElementById("bottomDisplay1").innerText = `${bottom}°`;
  document.getElementById("bottomDisplay2").innerText = `${bottom}°`;

  document.getElementById("leftDisplay1").innerText = `${left}°`;
  document.getElementById("leftDisplay2").innerText = `${left}°`;

  document.getElementById("rightDisplay1").innerText = `${right}°`;
  document.getElementById("rightDisplay2").innerText = `${right}°`;

  // MATRIX
  let matrix = [
    [4, -1, 0, -1, top + left],
    [-1, 4, -1, 0, top + right],
    [0, -1, 4, -1, bottom + right],
    [-1, 0, -1, 4, bottom + left],
  ];

  let n = 4;

  // Gaussian elimination
  for (let i = 0; i < n; i++) {
    let pivot = matrix[i][i];

    for (let j = 0; j < n + 1; j++) {
      matrix[i][j] /= pivot;
    }

    for (let k = i + 1; k < n; k++) {
      let factor = matrix[k][i];
      for (let j = 0; j < n + 1; j++) {
        matrix[k][j] -= factor * matrix[i][j];
      }
    }
  }

  // back substitution
  let x = new Array(n);

  for (let i = n - 1; i >= 0; i--) {
    x[i] = matrix[i][n];
    for (let j = i + 1; j < n; j++) {
      x[i] -= matrix[i][j] * x[j];
    }
  }

  // output
  document.getElementById("t1Result").innerText = `${x[0].toFixed(2)} °C`;

  document.getElementById("t2Result").innerText = `${x[1].toFixed(2)} °C`;

  document.getElementById("t3Result").innerText = `${x[2].toFixed(2)} °C`;

  document.getElementById("t4Result").innerText = `${x[3].toFixed(2)} °C`;

  document.getElementById("t1Status").innerText = getStatus(x[0]);

  document.getElementById("t2Status").innerText = getStatus(x[1]);

  document.getElementById("t3Status").innerText = getStatus(x[2]);

  document.getElementById("t4Status").innerText = getStatus(x[3]);
}

function getStatus(temp) {
  if (temp < 25) {
    return "🟢 Cool";
  } else if (temp < 40) {
    return "🟡 Normal";
  } else if (temp < 60) {
    return "🟠 Warm";
  } else {
    return "🔴 Hot";
  }
}

function gamingPreset() {
  document.getElementById("top").value = 25;
  document.getElementById("bottom").value = 35;
  document.getElementById("left").value = 20;
  document.getElementById("right").value = 30;
}

function renderPreset() {
  document.getElementById("top").value = 35;
  document.getElementById("bottom").value = 45;
  document.getElementById("left").value = 30;
  document.getElementById("right").value = 40;
}

function resetFields() {
  document.getElementById("top").value = 20;
  document.getElementById("bottom").value = 30;
  document.getElementById("left").value = 10;
  document.getElementById("right").value = 40;

  document.getElementById("t1Result").innerText = "--";
  document.getElementById("t2Result").innerText = "--";
  document.getElementById("t3Result").innerText = "--";
  document.getElementById("t4Result").innerText = "--";

  document.getElementById("t1Status").innerText = "Waiting...";
  document.getElementById("t2Status").innerText = "Waiting...";
  document.getElementById("t3Status").innerText = "Waiting...";
  document.getElementById("t4Status").innerText = "Waiting...";
}

function startApp() {
  confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
  document.getElementById("welcomeModal").style.display = "none";
}
