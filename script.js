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