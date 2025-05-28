const showAmount = 12;
const errorRate = 0.9;

let seqNo = 0;
// let ackNo = 0;
let packetWidth = 64;
let srcWindowSize = 2;
let desWindowSize = 2;
let base = 0;

const timerMap = {};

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

  let window = document.createElement("div");
  window.className = "receiving window";
  window.style.width = size * packetWidth + "px";

  let sendSeq = document.getElementsByClassName("receiving sequence")[0];
  sendSeq.appendChild(window);
}

/** MODIFY UI */
function slideSendingWindow() {
  const sendWindow = document.getElementsByClassName("sending window")[0];

  let currentLeft = parseInt(sendWindow.style.left, 10) || base;
  let seq = document.getElementsByClassName("src packet");
  let idx = Math.round(currentLeft / packetWidth);
  console.log(idx);
  if (
    currentLeft < packetWidth * srcWindowSize &&
    seq[idx].className == `src packet ${idx} acked`
  ) {
    sendWindow.style.left = `${currentLeft + packetWidth}px`;
    base = idx;
  } else {
    log("not sliding");
  }
}

function slideReceiver() {
  const rWindow = document.getElementsByClassName("receiving window")[0];

  let currentLeft = parseInt(rWindow.style.left, 10) || 0;
  let seq = document.getElementsByClassName("des packet");
  let idx = Math.round(currentLeft / packetWidth);
  console.log(idx);
  if (
    currentLeft < packetWidth * srcWindowSize &&
    seq[idx].className == `des packet ${idx} acked`
  ) {
    rWindow.style.left = `${currentLeft + packetWidth}px`;
    base = idx;
  } else {
    log("not sliding");
  }
}

/** SENDING */
function send(seqNo) {
  log("SEND PACKET\t: sent packet, seqNo=" + seqNo);
  const seq = document.getElementsByClassName("packet");

  if (seqNo < srcWindowSize) {
    seq[seqNo].className += " sent";

    startTimer(seqNo);
    ack(seqNo);
  }
  // const desSeq = document.getElementsByClassName("des packet");
  // desSeq[seqNo].className += " acked";
}

function sendAll() {
  // send every 1 sec
  for (let i = 0; i < srcWindowSize; i++) {
    setTimeout(() => {
      send(i);
      log(i);
      startTimer(i);
    }, i * 1000);
  }
}

function startTimer(seqNo) {
  const seq = document.getElementsByClassName("packet");
  const ackedPacket = `src packet ${seqNo} acked`;

  const timerId = setTimeout(() => {
    log("TIMER\t: start timer " + seqNo);

    if (seq[seqNo].className != ackedPacket) {
      log(`TIMEOUT ${seqNo}`);
      resend(seqNo);
      startTimer(seqNo);
    }
  }, 5000);
  log("timerid: " + timerId);

  return timerId;
}

function clearTime(seqNo) {
  const timerId = timerMap[seqNo];
  if (timerId) {
    clearTimeout(timerId);
    log(`TIMER CLEAR: ${seqNo}`);
    delete timerMap[seqNo];
  }
}

function resend(seqNo) {
  log("RESEND: resending " + seqNo);

  send(seqNo);
  logArea.append(logText);
}

function ackUi(seqNo) {
  console.log(seqNo);
  const seq = document.getElementsByClassName("src packet");

  if (seq[seqNo].className == `src packet ${seqNo} sent`) {
    seq[seqNo].className = seq[seqNo].className.replace("sent", "acked");
  } else {
    log("ERROR: no packet received to Ack");
  }
}

function ack(seqNo) {
  let p = Math.random();
  log("Debug: ack p=" + p);
  let result = false;

  setTimeout(() => {
    if (p <= errorRate) {
      log("ACK " + seqNo);
      ackUi(seqNo);
      result = true;
      clearTime(seqNo);

      slideSendingWindow();
    } else {
      log("ACK CORRUPTED");
    }
  }, Math.random() * 3000);

  // seqNo++;
  return result;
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

// onload
function drawAll() {
  drawSrcSeq(showAmount);
  drawDesSeq(showAmount);
  drawSendingWindow(srcWindowSize);
  drawReceivingWindow(desWindowSize);
  setSrcWindowOptions();
  setDesWindowOptions();
}
