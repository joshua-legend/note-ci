const { NOTE_KEY = "" } = process.env;

console.log("열쇠:", NOTE_KEY);
console.log("글자 수:", NOTE_KEY.length);
console.log("띄어서:", [...NOTE_KEY].join(" "));
