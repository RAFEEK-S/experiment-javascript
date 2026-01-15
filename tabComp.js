var firstBtn = document.getElementById("first-btn");
var secondBtn = document.getElementById("second-btn");
var firstParas = document.getElementById("first-paras");
var secondParas = document.getElementById("second-paras");

firstBtn.addEventListener("click", () => {
  firstpara();
});
secondBtn.addEventListener("click", () => {
  secondpara();
});

function firstpara() {
  secondParas.classList.remove("show");
  firstParas.classList.add("active");
}
function secondpara() {
  secondParas.classList.add("show");
  firstParas.classList.remove("active");
}
