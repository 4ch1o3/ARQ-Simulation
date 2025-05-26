let seqNo = 0;
function draw() {
  const frameWidth = 70;
  const frameHeight = 64;
  const srcWindowSize = 4;
  const desWindowSize = 4;
  const padding = 8;

  let srcCanvas = document.getElementById("sending-window");
  let desCanvas = document.getElementById("receiving-window");

  let src = srcCanvas.getContext("2d");
  src.canvas.width = frameWidth * srcWindowSize + padding * (srcWindowSize + 1);
  src.canvas.height = frameHeight + padding * 2;

  let des = desCanvas.getContext("2d");
  des.canvas.width = frameWidth * desWindowSize + padding * (desWindowSize + 1);
  des.canvas.height = frameHeight + padding * 2;

  // sending window
  src.fillStyle = "black";
  src.fillRect(8, 0, frameWidth * srcWindowSize, 80);

  src.fillStyle = "black";
  src.fillRect(
    6,
    6,
    frameWidth * srcWindowSize + 8 * (srcWindowSize - 1) + 4,
    frameHeight + 4
  );
  src.clearRect(
    8,
    8,
    frameWidth * srcWindowSize + 8 * (srcWindowSize - 1),
    frameHeight
  );

  for (let i = 1; i < srcWindowSize + 1; i++) {
    src.strokeStyle = "rgb(0 0 0 / 100%)";
    src.beginPath();
    src.moveTo(8 + frameWidth * i, 8);
    src.lineTo(8 + frameWidth * i, 8 + frameHeight);
    src.stroke();
  }

  // receiving window
  des.fillStyle = "black";

  des.fillRect(8, 0, frameWidth * desWindowSize, 80);

  des.fillRect(
    6,
    6,
    frameWidth * desWindowSize + 8 * (desWindowSize - 1) + 4,
    frameHeight + 4
  );
  des.clearRect(
    8,
    8,
    frameWidth * desWindowSize + 8 * (desWindowSize - 1),
    frameHeight
  );

  for (let i = 1; i < desWindowSize + 1; i++) {
    des.strokeStyle = "rgb(0 0 0 / 100%)";
    des.beginPath();
    des.moveTo(8 + frameWidth * i, 8);
    des.lineTo(8 + frameWidth * i, 8 + frameHeight);
    des.stroke();
  }
}
