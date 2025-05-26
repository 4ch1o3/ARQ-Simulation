import { Packet } from "./packet.js";
const packet = new Packet();

function sendAck(e) {
  let ackCollection = document.getElementsByClassName("ack");

  let acks = [];

  Array.from(ackCollection).forEach((ack) => {
    acks.push(ack);
  });

  let desCanvas = document.getElementById("receiving-window");
  let des = desCanvas.getContext("2d");

  let ackNo = e.target.id.substring(3); // error
  //   console.log(seqNo);

  des.fillStyle = "orange";
  des.fillRect(
    packet.frameWidth * ackNo + packet.padding,
    packet.padding,
    packet.frameWidth - 1, // leave border
    packet.frameHeight
  );
}

window.sendAck = function (e) {
  sendAck(e);
};
