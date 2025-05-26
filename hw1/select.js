function onSelected(e) {
  // only works with level 1, single weather-list element
  // let weatherList = document.getElementsByClassName("weather-list")[0];
  // let selectedValue = weatherList.options[weatherList.selectedIndex].value;

  // let box = document.getElementById("box");
  // box.className = selectedValue;

  let selectedValue = e.target.value;
  let selectedId = e.target.id.substring(15);

  let targetBox = document.getElementsByClassName(
    "created-box-" + selectedId
  )[0];

  if (targetBox != undefined) {
    targetBox.className = "created-box-" + selectedId + " " + selectedValue;
    // window.localStorage.setItem("created-box-" + selectedId, selectedValue);
  }
  // single box - level 1
  else {
    let box = document.getElementById("box");
    box.className = selectedValue;
  }
}

async function onWeatherFetch(city, id) {
  let weather = await fetchWeatherInfo(city, id);
  // console.log(weather);
  if (weather) {
    let fWeather = weather.name.toLowerCase().replace(" ", "-");
    let targetBox = document.getElementsByClassName("created-box-" + id)[0];
    console.log(targetBox);

    if (targetBox != undefined) {
      targetBox.className = "created-box-" + id + " weather-" + fWeather;
    }
  } else {
    alert(error);
  }
}
