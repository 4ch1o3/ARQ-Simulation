export class Packet {
  timerId;
  acked;
  seqNo;

  constructor(seqNo, state, acked) {
    this.timerId = seqNo;
    this.seqNo = seqNo;
    this.acked = acked;
  }
}
