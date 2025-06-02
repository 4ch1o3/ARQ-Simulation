const p = 0.5; // probability of ack failing
const timeLimit = 5000; // ms
// const showAmount = 12;

let srcBase = 0;
let desBase = 0;

let nextSeqNum = 0;
let isDone = false;

const srcSeq = document.getElementsByClassName("src packet");
const desSeq = document.getElementsByClassName("des packet");

const timers = {};

function run() {
  sendAvailablePackets();
}

function sendAvailablePackets() {
  if (isDone) return;

  // Continue sending packets while within window and not exceeding total packets
  while (nextSeqNum < srcBase + srcWindowSize && nextSeqNum < showAmount) {
    sendPacket(nextSeqNum);
    nextSeqNum++;
    console.log("Sent packet:", nextSeqNum - 1);
  }

  // Check if all packets have been sent and acknowledged
  if (srcBase >= showAmount) {
    isDone = true;
    log("All packets sent and acknowledged!");
  }
}

function checkFinished() {
  if (nextSeqNum < srcBase + srcWindowSize && nextSeqNum < showAmount) {
    isDone = false;
    sendAvailablePackets();
  }
}

function sendPacket(seqNo) {
  if (seqNo >= srcBase + srcWindowSize) return;

  const isResending =
    srcSeq[seqNo].className.includes("sent") ||
    srcSeq[seqNo].className.includes("acked");

  if (isResending) {
    log(`RESEND: packet ${seqNo}`);
    if (timers[seqNo]) {
      clearTimeout(timers[seqNo]);
    }
  }
  log(`SEND PACKET: ${nextSeqNum}`);

  srcSeq[seqNo].className = `src packet ${seqNo} sent`;
  desSeq[seqNo].className = `des packet ${seqNo} received`;

  timers[seqNo] = startTimer(seqNo);

  if (Math.random() < p) {
    corruptAck(seqNo);
  } else {
    ack(seqNo);
  }
}

function startTimer(seqNo) {
  log(`TIMER: start timer for packet ${seqNo}`);
  const timerId = setTimeout(() => {
    log(`TIMER: timeout for packet ${seqNo}`);
    sendPacket(seqNo);
  }, timeLimit);

  return timerId;
}

function ack(seqNo) {
  setTimeout(() => {
    log(`ACK: ${seqNo}`);

    srcSeq[seqNo].className = srcSeq[seqNo].className.replace("sent", "acked");
    const x = document.getElementById(`x-${seqNo}`);
    if (x) {
      srcSeq[seqNo].removeChild(x);
    }
    if (timers[seqNo]) {
      clearTimeout(timers[seqNo]);
      delete timers[seqNo];
      log(`TIMER ${seqNo}: clear`);
    }

    slideSender();
    slideReceiver();

    // sendAvailablePackets();
  }, Math.random() * 3000);

  return seqNo;
}

function corruptAck(seqNo) {
  const x = document.createElement("div");
  x.innerHTML = "X";
  x.style.color = "red";
  x.style.position = "absolute";
  x.style.left = "16px";
  x.style.top = "16px";
  x.id = `x-${seqNo}`;

  if (!document.getElementById(`x-${seqNo}`)) {
    srcSeq[seqNo].appendChild(x);
  }

  log(`ACK CORRUPTED ${seqNo}`);
}

function slideSender() {
  const srcWindow = document.getElementsByClassName("sending window")[0];
  let cnt = 0;

  for (let i = srcBase; i < showAmount - srcWindowSize; i++) {
    const acked = `src packet ${i} acked`;
    if (srcSeq[i].className === acked) {
      cnt++;
    } else {
      break;
    }

    if (cnt > 0) {
      srcBase += cnt;

      const currentLeft = parseInt(srcWindow.style.left, 10) || 0;
      const left =
        currentLeft + packetWidth * cnt > packetWidth * showAmount
          ? packetWidth * (showAmount - srcWindowSize)
          : currentLeft + packetWidth * cnt;
      srcWindow.style.left = `${left}px`;
    }
  }
  checkFinished();
}

function slideReceiver() {
  const desWindow = document.getElementsByClassName("receiving window")[0];
  let cnt = 0;

  for (let i = desBase; i < showAmount - desWindowSize; i++) {
    const received = `des packet ${i} received`;
    if (desSeq[i].className === received) {
      cnt++;
    } else {
      break;
    }
  }

  if (cnt > 0) {
    desBase += cnt;

    const currentLeft = parseInt(desWindow.style.left, 10) || 0;
    const left =
      currentLeft + packetWidth * cnt > packetWidth * showAmount
        ? packetWidth * (showAmount - desWindowSize)
        : currentLeft + packetWidth * cnt;
    desWindow.style.left = `${left}px`;
  }
}
