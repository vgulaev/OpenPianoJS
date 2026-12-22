export class MIDIPiano {
  onMIDIFailure( msg ) {
    console.log( "Failed to get MIDI access - " + msg );
  }

  doMidiAccess(piano) {
    console.log("Try init MIDI")
    return new Promise((resolve, reject) => {
      navigator.requestMIDIAccess({sysex: true}).then(midiAccess => {
        // console.log("midiAccess:", midiAccess)
        // console.log("midiAccess.inputs.length", midiAccess.inputs.length)
        for (let entry of midiAccess.inputs) {
          this.input = entry[1];
          console.log("Input port [type:'" + this.input.type + "'] id:'" + this.input.id +
            "' manufacturer:'" + this.input.manufacturer + "' name:'" + this.input.name +
            "' version:'" + this.input.version + "'" );
          this.input.onmidimessage = event => piano.onMIDIMessage(event);
          break;
        }
        // console.log("this.input", this.input)
        resolve();
      }, this.onMIDIFailure);
    });
  }

  initMIDI(piano) {
    navigator.permissions.query({ name: "midi", sysex: true })
      .then((result) => console.log("result.state", result.state) || (result.state === "granted") && this.doMidiAccess(piano)         
      // if (result.state === "granted") {
      // } else if (result.state === "prompt") {
      // }
    );
  }
}
