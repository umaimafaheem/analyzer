function analyze() {
  var n = document.getElementById("num").value;
  var message = "";

  if (n === "") {
    alert("Please enter a number first!");
    return;
  }

  n = Number(n); 

  // Even or Odd
  if (n % 2 == 0)
    message += "Even number\n";
  else
    message += "Odd number\n";

  // Positive or Negative
  if (n > 0)
    message += "Positive number\n";
  else if (n < 0)
    message += "Negative number\n";


  // Prime or not
  if (n == 2 || n == 3)
    message += "Prime number\n";
  else if (n % 2 == 0 || n % 3 == 0 || n < 2)
    message += "Not prime\n";
  else
    message += "Maybe prime\n";

  
  document.getElementById("output").innerText = message;
}

function clearAll() {
  document.getElementById("num").value = "";
  document.getElementById("output").innerText = "";
}
