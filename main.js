let canvas = document.getElementById("c");
let ctx = canvas.getContext("2d");

//ctx.strokeRect(0,0,300,150);

//ctx.beginPath();
//ctx.moveTo(50,50);
//ctx.lineTo(100,100);
//ctx.stroke();


//ctx.beginPath();
//ctx.moveTo(100,50); (убрали)
//ctx.strokeStyle = "rgb(255,0,0)";
//ctx.arc(100,50,50,Math.PI, 0, true); //Math.PI * 2 (будет круг)
//ctx.stroke();


//let blue = {
//    "x": 200,
 //   "y": 100,
 //   "color": "blue",
//    "r": 20,
//    "draw": function () {
 //       ctx.strokeStyle = "blue";
 //       ctx.beginPath();
//        ctx.arc(200,100,20,Math.PI * 2, 0, true);
 //       ctx.stroke();
 //   }
//}


//let red = {
 //   "x": 100,
//    "y": 100,
 //   "color": "red",
 //   "r": 20,
//    "draw": function () {
 //       ctx.strokeStyle = "red";
 //       ctx.beginPath();
 //       ctx.arc(100,200,20,Math.PI * 2, 0, true);
 //       ctx.stroke();
 //   }
//}

//red.draw();
//blue.draw();
//let red = new Bubble (100,100,20,"red");
//let blue = new Bubble (200,100,20,"blue");


function getRand(max) {
    return Math.floor(Math.random() * max);
}

let bubbles = [];
for(let i = 0; i < 10; i++) {

    bubbles.push(new Bubble(
        getRand( 200),
        getRand(100),
        getRand(50),
        "rgb("+ getRand(255) + "," + getRand(255) + "," + getRand(255) + ")"
    ));
}

function draw () {
    ctx.strokeStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.r, Math.PI * 2,0, true);
    ctx.stroke();
}

function Bubble (x,y,r,color) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.color = color;
    this.draw = draw;
}

//red.draw();
//blue.draw();

bubbles.forEach(bubble => bubble.draw());


class Car {
    constructor(producer, model, year, avgSpeed) {
        this.producer = producer;
        this.model = model;
        this.year = year;
        this.avgSpeed = avgSpeed;
    }


    // 1. Вывод информации
    info() {
        return {
            producer: this.producer,
            model: this.model,
            year: this.year,
            avgSpeed: this.avgSpeed
        };
    }

    