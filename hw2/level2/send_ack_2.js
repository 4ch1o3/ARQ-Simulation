import { Packet } from "./packet.js";
import { PacketUI } from "./packetUI.js";
const packetUi = new PacketUI();

function sendAck(e) {
  let ackCollection = document.getElementsByClassName("ack");

  let acks = [];

  Array.from(ackCollection).forEach((ack) => {
    acks.push(ack);
  });

  let srcCanvas = document.getElementById("sending-window");
  let src = srcCanvas.getContext("2d");

  let desCanvas = document.getElementById("receiving-window");
  let des = desCanvas.getContext("2d");

  let ackNo = e.target.id.substring(3); // error
  //   console.log(seqNo);

  des.fillStyle = "orange";
  des.fillRect(
    packetUi.frameWidth * ackNo + packetUi.padding,
    packetUi.padding,
    packetUi.frameWidth - 1, // leave border
    packetUi.frameHeight
  );

  src.fillStyle = "orange";
  src.fillRect(
    packetUi.frameWidth * ackNo + packetUi.padding,
    packetUi.padding,
    packetUi.frameWidth - 1, // leave border
    packetUi.frameHeight
  );
}

window.sendAck = function (e) {
  sendAck(e);
};
