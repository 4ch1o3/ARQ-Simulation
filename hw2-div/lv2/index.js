const showAmount = 12;

let seqNo = 0;
let packetWidth = 64;
let srcWindowSize = 8;
let desWindowSize = 8;
let base = 0;

/** DRAWING */
function drawSrcSeq(packetCount) {
  let sendSeq = document.getElementsByClassName("sending sequence")[0];
  //   let packetCount = 12;
  for (let i = 0; i < packetCount; i++) {
    let packet = document.createElement("div");
    packet.className = "src packet " + i;

    sendSeq.appendChild(packet);
  }
}

function drawDesSeq(packetCount) {
  let sendSeq = document.getElementsByClassName("receiving sequence")[0];
  //   let packetCount = 12;
  for (let i = 0; i < packetCount; i++) {
    let packet = document.createElement("div");
    packet.className = "des packet " + i;

    sendSeq.appendChild(packet);
  }
}

function drawSendingWindow(size) {
  let prevWindow = document.getElementsByClassName("sending window")[0];
  if (prevWindow) {
    prevWindow.remove();
  }
  let window = document.createElement("div");
  window.className = "sending window";
  window.style.width = size * packetWidth + "px";

  let sendSeq = document.getElementsByClassName("sending sequence")[0];
  sendSeq.appendChild(window);
}

function drawReceivingWindow(size) {
  let prevWindow = document.getElementsByClassName("receiving window")[0];
  if (prevWindow) {
    prevWindow.remove();
  }

  let prevButtons = Array.from(document.getElementsByClassName("ack"));
  if (prevButtons) {
    let prevLength = prevButtons.length;

    for (let i = 0; i < prevLength; i++) {
      prevButtons[i].remove();
    }
  }

  let window = document.createElement("div");
  window.className = "receiving window";
  window.style.width = size * packetWidth + "px";

  let sendSeq = document.getElementsByClassName("receiving sequence")[0];
  sendSeq.appendChild(window);

  for (let i = 0; i < size; i++) {
    let ackButton = document.createElement("button");
    ackButton.innerHTML = "ACK " + i;
    ackButton.style.width = packetWidth + "px";
    ackButton.className = "ack button " + i;

    ackButton.onclick = function (i) {
      ack(i);
    };

    let desBuffer = document.getElementsByClassName("buffer")[1];
    desBuffer.append(ackButton);
  }
}

/** MODIFY UI */
function slideSendingWindow() {
  // console.log("acked. sliding...");
  const sendWindow = document.getElementsByClassName("sending window")[0];

  let currentLeft = parseInt(sendWindow.style.left, 10) || base;
  let seq = document.getElementsByClassName("src packet");
  let idx = Math.round(currentLeft / packetWidth);
  console.log(idx);
  if (
    currentLeft < packetWidth * srcWindowSize &&
    seq[idx].className == "src packet " + idx + " acked"
  ) {
    sendWindow.style.left = currentLeft + packetWidth + "px";
  } else {
    alert("cannot slide");
  }
}

/** SENDING */
function send() {
  const logText = document.createElement("p");
  logText.innerHTML = "sent packet, seqNo=" + seqNo;
  const seq = document.getElementsByClassName("packet");
  if (seqNo < srcWindowSize) {
    seq[seqNo++].className += " sent";
  }
}

function sendAll() {
  for (let i = 0; i < srcWindowSize; i++) {
    send();
    startTimer(i);
  }
}

function startTimer(seqNo) {
  console.log("start timer " + seqNo);
  const seq = document.getElementsByClassName("packet");

  setTimeout(() => {
    if (seq[seqNo].className != "src packet " + seqNo + " acked") {
      resend();
      startTimer(seqNo);
    } else {
      // clearTimeout(); // ?
      return;
    }
  }, 5000);
}

function resend(seqNo) {
  seqNo -= 1;
  send();
}

function ack(e) {
  const ackNo = parseInt(e.target.className.substring(10));
  const seq = document.getElementsByClassName("src packet");
  console.log(seq);
  const desSeq = document.getElementsByClassName("des packet");

  if (seq[ackNo].className == "src packet " + ackNo + " sent") {
    seq[ackNo].className = seq[ackNo].className.replace("sent", "acked");
    desSeq[ackNo].className += " acked";

    console.log(desSeq[ackNo].className);
  } else {
    alert("no packet received to Ack");
  }
}

function setSrcWindowOptions() {
  let select = document.getElementsByClassName("sending-window-size")[0];
  for (let i = 0; i < showAmount; i++) {
    select[i] = new Option(i, i, false, i == srcWindowSize ? true : false);
  }
  select.addEventListener("change", function (e) {
    setSrcWindowSize(e.target.value);
  });
}

function setDesWindowOptions() {
  let select = document.getElementsByClassName("receiving-window-size")[0];
  for (let i = 0; i < showAmount; i++) {
    select[i] = new Option(i, i, false, i == desWindowSize ? true : false);
  }
  select.addEventListener("change", function (e) {
    setDesWindowSize(e.target.value);
  });
}

function setSrcWindowSize(size) {
  srcWindowSize = size;
  drawSendingWindow(size);
}

function setDesWindowSize(size) {
  desWindowSize = size;
  drawReceivingWindow(size);
}
function drawAll() {
  drawSrcSeq(showAmount);
  drawDesSeq(showAmount);
  drawSendingWindow(srcWindowSize);
  drawReceivingWindow(desWindowSize);
  setSrcWindowOptions();
  setDesWindowOptions();
}
