console.log("application started");
setTimeout(()=>{
    console.log("life is time we wait 500miliseconds");

},500);
Promise.resolve().then(()=>{
    console.log("life is promise we wait");
});
process.nextTick(()=>{
    console.log("life is nextTick we wait");
});
setImmediate(()=>{
    console.log("life is setImmediate we wait");
});
//Print Application finished synchronously.
console.log("application finished");
setTimeout(()=>{
    console.log("life is time we wait 1000miliseconds");
},1000);