let song;
let fft;

function preload() {
    song = loadSound('WarRoom (mp3cut.net)-2.mp3');
}

function setup() {
    createCanvas(800, 600);
    fft = new p5.FFT();
    song.play();
}

function draw() {
    background(0);
    
    let bass = fft.getEnergy("bass");
    let lowMid = fft.getEnergy("lowMid"); 
    let mid = fft.getEnergy("mid");
    let highMid = fft.getEnergy("highMid");
    let treble = fft.getEnergy("treble");
    
    let centerX1 = width/2 + sin(frameCount * 0.02) * 30;
    let centerY1 = height/2 + cos(frameCount * 0.025) * 20;
    
    let centerX2 = width/2 + sin(frameCount * 0.03) * -40;
    let centerY2 = height/2 + cos(frameCount * 0.02) * 35;
    
    noFill();
    strokeWeight(3);
    
    let bassRadius = map(bass, 0, 255, 50, 150);
    let bassOvalX = bassRadius + sin(frameCount * 0.05) * 30;
    let bassOvalY = bassRadius + cos(frameCount * 0.07) * 20;
    
    stroke(255, 80, 120, 200);
    ellipse(centerX1, centerY1, bassOvalX * 2, bassOvalY * 2);
    
    let lowMidRadius = map(lowMid, 0, 255, 80, 180);
    push();
    translate(centerX2, centerY2);
    rotate(frameCount * 0.01);
    stroke(255, 150, 80, 180);
    ellipse(0, 0, lowMidRadius * 2, lowMidRadius * 1.5);
    pop();
    
    let midRadius = map(mid, 0, 255, 110, 210);
    let midOvalX = midRadius + sin(frameCount * 0.08) * 50;
    let midOvalY = midRadius + cos(frameCount * 0.06) * 40;
    
    push();
    translate(width/2, height/2);
    rotate(frameCount * -0.005);
    stroke(80, 255, 120, 160);
    ellipse(0, 0, midOvalX * 2, midOvalY * 2);
    pop();
    
    let highMidRadius = map(highMid, 0, 255, 140, 240);
    let centerX3 = width/2 + sin(frameCount * 0.04) * 60;
    let centerY3 = height/2 + cos(frameCount * 0.035) * 45;
    
    push();
    translate(centerX3, centerY3);
    rotate(frameCount * 0.015);
    stroke(80, 150, 255, 140);
    ellipse(0, 0, highMidRadius * 2.5, highMidRadius * 0.8);
    pop();
    
    let trebleRadius = map(treble, 0, 255, 170, 270);
    
    stroke(200, 80, 255, 120);
    ellipse(centerX1 + 20, centerY1 - 15, trebleRadius * 2, trebleRadius * 2);
    
    stroke(255, 200, 80, 100);
    ellipse(centerX2 - 25, centerY2 + 10, trebleRadius * 1.8, trebleRadius * 2.2);
    
    strokeWeight(1);
    for (let i = 0; i < 5; i++) {
        let innerRadius = 15 + i * 12 + sin(frameCount * 0.1 + i) * 15;
        let offsetX = sin(frameCount * 0.02 + i) * 25;
        let offsetY = cos(frameCount * 0.025 + i) * 20;
        
        stroke(255, 255, 255, 150 - i * 25);
        ellipse(width/2 + offsetX, height/2 + offsetY, innerRadius * 2, innerRadius * 2);
    }
    
    fill(255, 255, 255, 200);
    noStroke();
    ellipse(centerX1, centerY1, 6, 6);
    
    fill(255, 100, 100, 150);
    ellipse(centerX2, centerY2, 4, 4);
    
    fill(100, 255, 255, 150);
    ellipse(width/2, height/2, 8, 8);
}