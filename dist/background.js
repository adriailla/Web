const patchbay = new Patchbay({
    gravity: 10,
    slack: 1.5,
    lineThickness: 5,
    snapRadius: 100,
});
patchbay.start();

makeConnection([0.05, 0.02], [0.1, 0.1]);
makeConnection([0.22, 0.12], [0.17, 0.2]);
makeConnection([0.42, 0.16], [0.34, 0.24]);
makeConnection([0.60, 0.05], [0.54, 0.23]);
makeConnection([0.24, 0.2], [0.3, 0.3]);
makeConnection([0.7, 0.23], [0.6, 0.3]);
makeConnection([0.9, 0.28], [0.8, 0.15]);
makeConnection([0.25, 0.4], [0.1, 0.5]);
makeConnection([0.45, 0.4], [0.65, 0.55]);
makeConnection([0.45, 0.5], [0.7, 0.3]);
makeConnection([0.6, 0.6], [0.7, 0.7]);
makeConnection([0.1, 0.6], [0.25, 0.7]);
makeConnection([0.8, 0.65], [0.75, 0.67]);
makeConnection([0.9, 0.6], [0.9, 0.35]);
makeConnection([0.3, 0.8], [0.6, 0.75]);
makeConnection([0.35, 0.9], [0.15, 0.7]);
makeConnection([0.1, 0.95], [0.2, 0.8]);
makeConnection([0.65, 0.95], [0.5, 0.8]);
makeConnection([0.75, 0.95], [0.85, 0.8]);

function makeConnection(position1, position2) {
    patchbay.config.color = randomColor();
    patchbay.connect(document.querySelector(`[data-row*="${Math.floor(rows * position1[0])}"][data-col="${Math.floor(cols * position1[1])}"]`), document.querySelector(`[data-row="${Math.floor(rows * position2[0])}"][data-col="${Math.floor(cols * position2[1])}"]`));
}

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
}

document.querySelectorAll(".cable-drag-handle").forEach((el) => {
    el.remove();
    console.log("miw");
    
})