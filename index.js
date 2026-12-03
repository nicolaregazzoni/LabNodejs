//var ms = require('ms')
//let tempo = 60000
//tempo=ms(tempo)
//console.log(tempo)

const ms=require('ms');
const durate = [500,45000,120000,7200000,17280000];
console.log("--CONVERSIONE--");
durate.forEach((tempo) =>{
    const formatoBreve =ms(tempo);
    const formatoEsteso = ms(tempo,{long:true});
    console.log(`${tempo}ms -> ${formatoBreve}(${formatoEsteso})`);
})