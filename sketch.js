let circleX;

function setup() {
  createCanvas(400, 300);
  background(64, 224, 208);
}

function draw() {
  if (mouseIsPressed === true) {
    fill(0);
  } else {
    fill(255);
  }

  noStroke();
  fill(100, 0, 0);
  ellipse(mouseX, mouseY, 10, 20);
}