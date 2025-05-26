let boxList = [];
let length = 0;
let idx = 1;
let weather = "";
let color = "";
let city = "";

class BoxProperty {
  BoxProperty() {
    this.idx = idx;
    this.weather = weather;
    this.color = color;
  }
}

function createBox() {
  let div = document.createElement("div");

  div.id = "box";
  div.className = "created-box-" + idx;
  return div;
}

function createOptions() {
  let select = document.createElement("select");
  select.id = "created-select-" + idx;
  select.className = "weather-list";

  let options = [
    "Choose Weather",
    "Clear",
    "Clouds",
    "Scattered Clouds",
    "Broken Clouds",
    "Shower Rain",
    "Rain",
    "Thunderstorm",
    "Snow",
    "Mist",
  ];
  options.forEach(
    (option, key) =>
      (select[key] = new Option(
        option,
        "weather-" + option.toLowerCase().replace(" ", "-"),
        false,
        false
      ))
  );

  length += 1;

  select.addEventListener("change", onSelected);

  return select;
}

function createDiv() {
  let newBox = createBox();
  let newSelect = createOptions();

  let container = document.createElement("div");
  container.className = "created-container-" + idx++;

  container.appendChild(newBox);
  container.appendChild(newSelect);

  let div = document.getElementsByClassName("horizontal")[0];
  div.appendChild(container);
}

function removeBox() {
  let div = document.querySelector(".horizontal");
  let removeTarget = document.getElementsByClassName(
    "created-container-" + (idx - 1)
  )[0];

  if (length != 0) {
    length -= 1;

    div.removeChild(removeTarget);
    idx--;
  } else {
    alert("No box left to remove!");
  }
}

function createInputDiv() {
  let newBox = createBox();
  let newButton = document.createElement("button");
  newButton.textContent = "How's the weather here?";
  newButton.className = "created-button-" + idx;

  let newInput = document.createElement("input");
  newInput.addEventListener("input", onType);
  newInput.id = idx;

  newButton.onclick = function () {
    onWeatherFetch(city, newInput.id);
  };

  let container = document.createElement("div");
  container.className = "created-container-" + idx++;

  container.appendChild(newBox);
  container.appendChild(newInput);
  container.appendChild(newButton);

  let div = document.getElementsByClassName("horizontal")[0];
  div.appendChild(container);

  length++;
}

function onType(e) {
  city = e.target.value;
  // id = e.target.id.substring(14);
}
