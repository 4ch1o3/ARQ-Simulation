import { Packet } from "./packet.js";
const packet = new Packet();

function sendPacket() {
  const sendButton = document.getElementById("send");
  if (sendButton && seqNo < packet.srcWindowSize) {
    let srcCanvas = document.getElementById("sending-window");
    let src = srcCanvas.getContext("2d");

    // src.beginPath();
    // src.moveTo(8 + frameWidth * seqNo, 8);
    // src.lineTo(8 + frameWidth * seqNo, 8 + frameHeight);
    // src.stroke();

    src.fillStyle = "orange";
    src.fillRect(
      packet.frameWidth * seqNo + packet.padding,
      packet.padding,
      packet.frameWidth - 1, // leave border
      packet.frameHeight
    );

    seqNo++;
  } else {
    if (seqNo >= packet.srcWindowSize) alert("buffer full");
    else {
      alert(error);
    }
  }
}

window.sendPacket = function () {
  sendPacket();
};
