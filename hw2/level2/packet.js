export class Packet {
  timerId;
  state;
  seqNo;

  constructor(seqNo, state) {
    this.timerId = seqNo;
    this.seqNo = seqNo;
    this.state = state;
  }
}
