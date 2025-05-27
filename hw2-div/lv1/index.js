class PacketUi {
  frameWidth;
  frameHeight;
  padding;

  constructor(width, height, padding) {
    this.frameWidth = width;
    this.frameHeight = height;
    this.padding = padding;
  }
}

class WindowUi {
  size;
  windowType;
  packets;

  constructor(size, type, packets) {
    this.size = size;
    this.windowType = type;
    this.packets = packets;
  }
}

class SequenceUi {
  showLength;

  constructor(length) {
    this.showLength = length;
  }
}

const srcWindowSize = 4;
const desWindowSize = 4;
const srcShowLength = 8;
const desShowLength = 8;

let srcPacket = new PacketUi(srcWindowSize, "sending", []);
let desPacket = new PacketUi(desWindowSize, "receiving", []);

let srcWindow = new WindowUi(srcWindowSize, "sending", []);
let desWindow = new WindowUi(desWindowSize, "receiving", []);

let src = new SequenceUi(srcShowLength);
let des = new SequenceUi(desShowLength);

function drawSrcSeq() {
  let seq = document.createElement("div");
    seq.className = "sending-seq";
    seq.style.width = src.size;
    seq.style.height = ;
}

function drawDesSeq() {
  let seq = document.createElement("div");
    seq.className = "receiving-seq";
    seq.style.width = des.size;
}
