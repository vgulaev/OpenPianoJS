import {MIDIPiano} from './midiPiano.js';
import {Ut} from './ut.js';

export class Piano {
  constructor(app) {
    this.app = app;
    Ut.addEvents(this, ['onMIDIKeyPressed']);
  }

  init(mover) {
    this.midi = new MIDIPiano();
    this.midi.initMIDI(this);
    this.keys = new Set();
    this.mover = mover;
  }

  onMIDIMessage(event) {
    if (-1 != [254, 176].indexOf(event.data[0])) {
      return
    }
    // if (248 == event.data[0]) {
    //   return
    // }
    // console.log({event});
    this.app.stats.pressKey();
    this.dispatchEvent('onMIDIKeyPressed');
    if (144 == event.data[0]) {
      this.keys.add(event.data[1]);
      this.mover.checkNoteCorrectness(event.data[1]);
      this.mover.step(this.keys);
    } else {
      this.keys.delete(event.data[1]);
    }
    // if (144 == event.data[0]) {
    //   if (event.data[2] > 0) {
    //     this.keys.add(event.data[1]);
    //     this.mover.checkNoteCorrectness(event.data[1]);
    //     this.mover.step(this.keys);         
    //   } else {
    //     this.keys.delete(event.data[1]);
    //   }
    // }
  }
}
