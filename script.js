let leftTorque = 0;
let rightTorque = 0;
let leftWeight = 0;
let rightWeight = 0;
let tiltAngle = 0;
let objects = [];
let zIndexCounter = 3;
let colors = [
    '#B7B1F2',
    '#F7CFD8', 
    '#FBF3B9', 
    '#A6F1E0', 
    '#C1DBB3', 
    '#F0B86E'
];

function save() {
    const db = {
        leftWeight: leftWeight,
        rightWeight: rightWeight,
        leftTorque: leftTorque,
        rightTorque: rightTorque,
        tiltAngle: tiltAngle,
        objects: objects,
        zIndexCounter: zIndexCounter
    };
    localStorage.setItem("seesawDB", JSON.stringify(db));
}

function load() {
    const loadedData = JSON.parse(localStorage.getItem("seesawDB"));
    if (!loadedData) {
        return;
    }

    objects = loadedData.objects || [];
    leftTorque = loadedData.leftTorque || 0;
    rightTorque = loadedData.rightTorque || 0;
    leftWeight = loadedData.leftWeight || 0;
    rightWeight = loadedData.rightWeight || 0;
    tiltAngle = loadedData.tiltAngle || 0;
    zIndexCounter = loadedData.zIndexCounter || 3;

    objects.forEach((obj) => {
        createWeightObjectFromData(obj.x, obj.weight, obj.color, obj.zIndex);
    });

    changePlankTiltVisual(tiltAngle);
    info();
}

function reset() {
    localStorage.removeItem("seesawDB");
    document.querySelectorAll(".weight-object").forEach((obj) => obj.remove());
    objects = [];
    leftTorque = 0;
    rightTorque = 0;
    leftWeight = 0;
    rightWeight = 0;
    tiltAngle = 0;
    zIndexCounter = 3;

    changePlankTiltVisual(0);
    info();
}

function createRandomWeight() {
    return Math.floor(Math.random() * 10) + 1; // Weight between 1 and 10
}

function info() {
    const leftWeightInfo = document.getElementById("left-weight");
    const rightWeightInfo = document.getElementById("right-weight");
    const tiltAngleInfo = document.getElementById("tilt-angle");
    leftWeightInfo.textContent = `${leftWeight} kg`;
    rightWeightInfo.textContent = `${rightWeight} kg`;
    tiltAngleInfo.textContent = `${tiltAngle.toFixed(1)}°`;
}

function calculateTorque(weight, distance) {
    return weight * distance;
}

function calculateAngle(leftTorque, rightTorque) {
    const angle = Math.max(-30, Math.min(30, (rightTorque - leftTorque) / 10));
    return angle;
}

function changePlankTiltVisual(tiltAngle) {
    const plank = document.getElementById("seesaw-plank");
    plank.style.transform = `translateX(-50%) rotate(${tiltAngle}deg)`;
}

function updateTorques(weight, distanceFromPivot) {
    if (distanceFromPivot < 0) {
        leftTorque += calculateTorque(weight, Math.abs(distanceFromPivot));
        leftWeight += weight;
    } else if (distanceFromPivot > 0) {
        rightTorque += calculateTorque(weight, Math.abs(distanceFromPivot));
        rightWeight += weight;
    } else {
        // Object placed at pivot, no torque contribution
    }
}

function getCoordinates(event) {
    const clickable = document.getElementById("clickable");
    const rect = clickable.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    return { x, y };
}

function createWeightObjectFromData(x, weight, color, zIndex) {
  const plank = document.getElementById("seesaw-plank");
  const weightObj = document.createElement("div");
  let size = 20 + weight * 4;
  let fontSize = Math.max(8, size / 3.5);

  weightObj.style.width = size + "px";
  weightObj.style.height = size + "px";
  weightObj.className = "weight-object";
  weightObj.style.backgroundColor = color;
  weightObj.textContent = weight + "kg";
  weightObj.style.left = x + "px";
  weightObj.style.top = -size + "px";
  weightObj.style.fontSize = fontSize + "px";
  weightObj.style.zIndex = zIndex.toString();
  weightObj.style.animation = "none";

  plank.appendChild(weightObj);
}

function createWeightObject(x, weight) {
  const plank = document.getElementById("seesaw-plank");
  const weightObj = document.createElement("div");
  let size = 20 + weight * 4;
  let fontSize = Math.max(8, size / 3.5);

  const color =
    colors[
      Math.floor(Math.random() * colors.length)
    ];

  weightObj.style.width = size + "px";
  weightObj.style.height = size + "px";
  weightObj.className = "weight-object";
  weightObj.style.backgroundColor = color;
  weightObj.textContent = weight + "kg";
  weightObj.style.left = x + "px";
  weightObj.style.top = -size + "px";
  weightObj.style.fontSize = fontSize + "px";
  weightObj.style.zIndex = zIndexCounter.toString();

  plank.appendChild(weightObj);

  objects.push({
    weight: weight,
    x: x,
    color: color,
    zIndex: zIndexCounter,
  });

  zIndexCounter += 1;
}

function handlePlankClick(event) {
  const { x, y } = getCoordinates(event);
  const distanceFromPivot = x - 200; // the plank is 400px wide, so pivot is at 200px
  const weight = createRandomWeight();

  createWeightObject(x, weight);
  updateTorques(weight, distanceFromPivot);
  tiltAngle = calculateAngle(leftTorque, rightTorque);
  changePlankTiltVisual(tiltAngle);
  info();
  save();

};

window.addEventListener("DOMContentLoaded", function() {
  load();

  document
    .getElementById("clickable")
    .addEventListener("click", handlePlankClick);

  document
    .getElementById("reset-btn")
    .addEventListener("click", reset);

  const clickableArea = document.getElementById('clickable');
  const weightPreview = document.createElement('div');
  weightPreview.id = 'weight-preview';
  document.body.appendChild(weightPreview);

  clickableArea.addEventListener('mousemove', (e) => {
    weightPreview.style.display = 'block';
    weightPreview.style.left = e.pageX + 'px';
    weightPreview.style.top = e.pageY + 'px';
  });

  clickableArea.addEventListener('mouseleave', () => {
    weightPreview.style.display = 'none';
  });


  if (!localStorage.getItem('seesawDB')) {
    info();
  }
});