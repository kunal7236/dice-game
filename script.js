dice_arr = [
  "one.png",
  "two.png",
  "three.png",
  "four.png",
  "five.png",
  "six.png",
];
let dir = "assets/DiceFaces/";
const thrw_btn = document.querySelector("#thrw_btn");
const dice = document.querySelectorAll("img");
const result = document.querySelectorAll("span");
let thrws = 0;
let wins = 0;
let winpercent = 0;
//Math.floor(Math.random() * (max - min + 1) ) + min; // here max=5 and min=0
function UpdateResult() {
  result[0].innerText = "No. of tries: " + thrws;
  result[1].innerText = "No. of Wins: " + wins;
  result[2].innerText = "Prob. of Winning: " + winpercent.toFixed(2);
}
function RolltheDice() {
  thrws += 1;
  let leftdie = Math.floor(Math.random() * 6);
  dice[0]["src"] = dir + dice_arr[leftdie];
  let rightdie = Math.floor(Math.random() * 6);
  dice[1]["src"] = dir + dice_arr[rightdie];
  if (leftdie == rightdie) wins += 1;
  winpercent = wins / thrws;
  UpdateResult();
}
thrw_btn.addEventListener("click", RolltheDice);
