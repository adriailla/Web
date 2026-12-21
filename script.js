import Patchbay from "patchbay.js";

const patchbay = new Patchbay({
    gravity: 1.5,
    segments: 30,
    draggable: true,
});

patchbay.connect(document.getElementById('input1'), document.getElementById('input2'), {
    color: randomColor(),
    slack: 1.2,
    snapRadius: 50,
});

patchbay.start();