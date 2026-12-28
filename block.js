class Block {
  constructor(index, time, data, prevHash) {
    this.index = index;
    this.time = time;
    this.data = data;
    this.prevHash = prevHash;
    this.hash = this.calcHash();
  }
  calcHash() {
    const str = this.index + this.time + JSON.stringify(this.data) + this.prevHash;
    return btoa(str);
  }
}

class Chain {
  constructor() {
    this.list = [this.genesis()];
  }
  genesis() {
    return new Block(0, new Date().toLocaleString(), "创世区块", "0");
  }
  addBlock(data) {
    const last = this.list[this.list.length - 1];
    const newB = new Block(this.list.length, new Date().toLocaleString(), data, last.hash);
    this.list.push(newB);
  }
  checkValid() {
    for(let i=1;i<this.list.length;i++){
      const curr = this.list[i];
      const pre = this.list[i-1];
      if(curr.hash !== curr.calcHash()) return false;
      if(curr.prevHash !== pre.hash) return false;
    }
    return true;
  }
}
const bc = new Chain();
