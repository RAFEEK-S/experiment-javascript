// var numOfPages = document.getElementById("pagi-num");

for (let i = 1; i <= 10; i++) {
  var pages = document.createElement("div");
  pages.innerHTML = i;
  document.body.append(pages);
  pages.addEventListener("click", () => {
    var currentPages = i;
    numOfPages(currentPages);
  });
}

function numOfPages(nums) {
  console.log(nums);
}
