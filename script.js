function calc() {
  let x = Number(document.getElementById("a").value);
  let y = Number(document.getElementById("b").value);
  document.getElementById("out").innerText =
    "Answer: " + (x + y);
}