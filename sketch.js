// Code from a modified Daniel Shiffman example
// https://thecodingtrain.com/

var angle = 0;
var seed;
let noiseAngle
function setup() {
  createCanvas(600, 400);
  seed = random(1000);
}
////////////////////////////////////////////////
function draw() {
  background(225);
  angleMode(DEGREES);
  randomSeed(seed);
  noiseAngle =-10+noise(frameCount/70)*20
  translate(300, height);
  branch(100, 10);
}
/////////////////////////////////////////////////
function branch(len, thickness, trunkLevel=1 ,angle = 0) {
  rotate(angle+noiseAngle);
  stroke(92,min(64+trunkLevel, 120),51);
  strokeWeight(thickness);
  line(0, 0, 0, -len);
  translate(0, -len);
  if (len > 4) {
    let angle
    push();
    angle =random(10,30);
    branch(len * random(0.5,0.8), thickness*0.6, trunkLevel*6, angle);
    pop();
    push();
    angle = -random(10,30);
    branch(len * random(0.5,0.8), thickness*0.6, trunkLevel*6, angle);
    pop();
  }
  else
  {
    leaf(50,200,100,100,10)
  }
}

function leaf(r, g, b, a, length) {
  fill(r + random(-50, 0), g + random(-50, 40), b + random(-50, 0), a);
  noStroke();
  push()
    translate(0,-length*cos(45))
    //shape of the leaf
    beginShape();
    for (let i = 45; i < 135; i++) {
      let x = length * cos(i);
      let y = length * sin(i);
      vertex(x, y);
    }
    endShape();
    translate(0,2*length*cos(45))
    beginShape();
    for (let i = 135; i >45; i--) {
      let x = length * cos(i);
      let y = length * sin(-i);
      vertex(x, y);
    }
    endShape();
  pop()
}