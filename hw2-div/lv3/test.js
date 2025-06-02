function log(content) {
  let logArea = document.getElementById("log");
  const logText = document.createElement("p");
  logText.innerHTML = content;

  logArea.append(logText);
}

function reset() {
  location.reload();
}
