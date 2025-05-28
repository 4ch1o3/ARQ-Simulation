import { Packet } from "./packet.js";
import { PacketUI } from "./packetUI.js";
const packet = new Packet();
const packetUi = new PacketUI();

let seqNo = 0;
function sendPacket() {
  let srcCanvas = document.getElementById("sending-window");
  let src = srcCanvas.getContext("2d");

  let buffer = [];
  const srcWindowSize = packetUi.srcWindowSize;

  for (let i = 0; i < srcWindowSize; i++) {
    buffer.push(new Packet(i, i, false));

    src.fillStyle = "yellow";
    src.fillRect(
      packetUi.frameWidth * i + packetUi.padding,
      packetUi.padding,
      packetUi.frameWidth - 1, // leave border
      packetUi.frameHeight
    );

    // wait 5 seconds and resend
    setTimeout(() => {
      if (!buffer[i]) {
        let logText = document.createElement("div");
        logText.innerHTML = "ACK not received, resend packet" + i;
        document.body.appendChild(logText);
        // resend
      }
    }, 5000);
  }

  console.log(buffer);
}

window.sendPacket = function () {
  sendPacket();
};
