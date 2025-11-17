var big = 100;
var score=-1;
var cothe = document.getElementById("cothe");
var doan = document.getElementById("doan");
var nhar = document.querySelectorAll(".nha");
var kay = document.querySelectorAll(".cay");
var vitri = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let step = 10;

cothe.src = "img/kat.png";
cothe.style.width = big + "px";
cothe.style.height = big + "px";

document.addEventListener("keydown", e => {
  let oldX = vitri.x;
  let oldY = vitri.y;
  if (e.key === "r") {
    cothe.src = "img/gun-cat.png";
    cothe.style.width = "auto";
  }
  if (e.key === "q") {
    cothe.src = "img/kat.png";
  }
  if (e.key === "e" && cothe.src.includes("img/gun-cat.png")) {

    var dan = document.createElement("img");
    var dx = 10;

    dan.src = "img/dan.png";
    dan.style.height = "12px";
    dan.style.position = "absolute";
    var posdan = { 
      x: vitri.x + 135, 
      y: vitri.y + 65 
    };

    if (cothe.style.transform === "scaleX(-1)") {
      dx = -10;
      dan.style.transform = "scaleX(-1)";
      posdan.x -= 140;
    }
    dan.style.left = posdan.x + "px";
    dan.style.top = posdan.y + "px";
    document.body.appendChild(dan);
    var interval = setInterval(function () {
      posdan.x += dx;
      dan.style.left = posdan.x + "px";
      const p = dan.getBoundingClientRect();
      const i = doan.getBoundingClientRect();
      if (!(p.right < i.left || p.left > i.right || p.bottom < i.top || p.top > i.bottom)) {
        randomitempos();
        clearInterval(interval);
        dan.remove();
      }
      if (posdan.x > window.innerWidth || posdan.x < 0) {
        clearInterval(interval);
        dan.remove();
      }

    }, 20);
  }
  if (e.key === "ArrowRight" || e.key === "d") {
    vitri.x += step;
    cothe.style.transform = "scaleX(1)";
  }
  if (e.key === "ArrowLeft" || e.key === "a") {
    vitri.x -= step;
    cothe.style.transform = "scaleX(-1)";
  }
  if (e.key === "ArrowUp" || e.key === "w") vitri.y -= step;
  if (e.key === "ArrowDown" || e.key === "s") vitri.y += step;

  vitri.x = Math.max(0, Math.min(vitri.x, window.innerWidth - big));
  vitri.y = Math.max(0, Math.min(vitri.y, window.innerHeight - big));

  cothe.style.left = vitri.x + "px";
  cothe.style.top = vitri.y + "px";

  if (vatcan() || vatcant()) {
    vitri.x = oldX;
    vitri.y = oldY;
    cothe.style.left = oldX + "px";
    cothe.style.top = oldY + "px";
  }

  vacham();
});
let daHien = false;
function randomitempos() {
  const rdl = Math.floor(Math.random() * (window.innerWidth - 366));
  const rdt = Math.floor(Math.random() * (window.innerHeight - 366));
  doan.style.left = rdl + "px";
  doan.style.top = rdt + "px";
  score++;
  document.getElementsByClassName("nhap")[1].value=score;
  if (score == 10 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 100 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/100.png";
    document.getElementById("chu").textContent="hunter of mouse"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 111 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/111.png";
    document.getElementById("chu").textContent="many achievements you need to unlock"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 350 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/350.png";
    document.getElementById("chu").textContent="three-five-zero"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 500 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/500.png";
    document.getElementById("chu").textContent="bruh"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 700 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/700.png";
    document.getElementById("chu").textContent="GOD?"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 1000 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/1000.png";
    document.getElementById("chu").textContent="lock at the clock pls"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
  else if (score == 5000 ) {
    document.getElementById("thanhtuut").style.display = "flex";
    document.getElementById("ach").src="img/5000.png";
    document.getElementById("chu").textContent="pls touch grass"
    setTimeout(() => {
      document.getElementById("thanhtuut").style.display = "none";
    }, 3000);
  }
}
randomitempos();

function vacham() {
  const p = cothe.getBoundingClientRect();
  const i = doan.getBoundingClientRect();
  if (!(p.right < i.left || p.left > i.right || p.bottom < i.top || p.top > i.bottom)) {
    randomitempos();
  }
}

function vatcan() {
  const p = cothe.getBoundingClientRect();
  for (let n of nhar) {
    const i = n.getBoundingClientRect();
    if (!(p.right < i.left || p.left > i.right || p.bottom < i.top || p.top > i.bottom)) {
      return true;
    }
  }
  return false;
}

function ramdomnha() {
  for (let i = 0; i < nhar.length; i++) {
    const maxX = window.innerWidth - nhar[i].offsetWidth;
    const maxY = window.innerHeight - nhar[i].offsetHeight;
    nhar[i].style.left = Math.floor(Math.random() * maxX) + "px";
    nhar[i].style.top = Math.floor(Math.random() * maxY) + "px";
  }
}
ramdomnha();

function vatcant() {
  const p = cothe.getBoundingClientRect();
  for (let n of kay) {
    const i = n.getBoundingClientRect();
    if (!(p.right < i.left || p.left > i.right || p.bottom < i.top || p.top > i.bottom)) {
      return true;
    }
  }
  return false;
}

function ramdomcay() {
  for (let i = 0; i < kay.length; i++) {
    let tries = 0;
    do {
      const maxX = window.innerWidth - kay[i].offsetWidth;
      const maxY = window.innerHeight - kay[i].offsetHeight;
      kay[i].style.left = Math.floor(Math.random() * maxX) + "px";
      kay[i].style.top = Math.floor(Math.random() * maxY) + "px";
      tries++;
    } while (kiemTraChamCacCayKhac(i) && tries < 100);
  }
}
ramdomcay();
function kiemTraChamCacCayKhac(index) {
  const rect1 = kay[index].getBoundingClientRect();
  for (let j = 0; j < kay.length; j++) {
    if (j === index) continue;
    const rect2 = kay[j].getBoundingClientRect();
    if (!(rect1.right < rect2.left || rect1.left > rect2.right || rect1.bottom < rect2.top || rect1.top > rect2.bottom)) {
      return true;
    }
  }
  return false;
}
