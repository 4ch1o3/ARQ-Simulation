let seqNo = 0;
let packetWidth = 64;
let windowSize = 8;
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

function drawSendingWindow() {
  let window = document.createElement("div");
  window.className = "sending window";

  let sendSeq = document.getElementsByClassName("sending sequence")[0];
  sendSeq.appendChild(window);
}

function drawReceivingWindow() {
  let window = document.createElement("div");
  window.className = "receiving window";

  let sendSeq = document.getElementsByClassName("receiving sequence")[0];
  sendSeq.appendChild(window);

  for (let i = windowSize - 1; i >= 0; i--) {
    let ackButton = document.createElement("button");
    ackButton.innerHTML = "ACK " + i;
    ackButton.style.width = packetWidth + "px";
    ackButton.className = "ack button " + i;

    ackButton.onclick = function (i) {
      ack(i);
    };

    sendSeq.after(ackButton);
  }
}

/** MODIFY UI */
function slideSendingWindow() {
  console.log("called");
  const sendWindow = document.getElementsByClassName("sending window")[0];

  let currentLeft = parseInt(sendWindow.style.left, 10) || base;

  if (currentLeft < packetWidth * windowSize) {
    sendWindow.style.left = currentLeft + packetWidth + "px";
  }
}

/** SENDING */
function send() {
  const seq = document.getElementsByClassName("packet");
  if (seqNo < windowSize) {
    seq[seqNo++].className += " sent";
  }
}

function sendAll() {
  for (let i = 0; i < windowSize; i++) {
    send();
  }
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

function drawAll() {
  drawSrcSeq(16);
  drawDesSeq(16);
  drawSendingWindow();
  drawReceivingWindow();
}
