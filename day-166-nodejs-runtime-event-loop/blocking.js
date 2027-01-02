console.log("Starting");

setTimeout(() => {
  console.log("Timer executed");
}, 100);

const start = Date.now();

while (Date.now() - start < 3000) {
  // Deliberately block JavaScript execution
}

console.log("Blocking finished");