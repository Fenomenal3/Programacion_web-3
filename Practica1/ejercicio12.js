/*
Proporcione un ejemplo concreto donde el anidamiento de callbacks se puede 
reescribir mejor con async/await haciendo el código más limpio y mantenible. 
*/
function evento1(callback){
    console.log("poniendo agua a la caldera");
    setTimeout(()=>{
        console.log("caldera con agua");
        callback();
    },2000);
}
function evento2(callback){
    console.log("poniendo la caldera con agua a hervir");
    setTimeout(()=>{
        console.log("caldera hervida");
        callback();
    },4000);
}
function evento3(){
    console.log("alistando tasa para poner agua");
    setTimeout(()=>{
        console.log("tasa con agua hervida");
    },6000);
}
/*evento1(()=>{
    evento2(()=>{
        evento3();
    });
});*/


async function evento4(){
    return new Promise(resolve => {
        console.log("poniendo agua a la caldera");
        setTimeout(()=>{
            console.log("caldera con agua");
            resolve();
        },2000);
    });
}

async function evento5(){
    return new Promise(resolve => {
        console.log("poniendo la caldera con agua a hervir");
        setTimeout(()=>{
            console.log("caldera hervida");
            resolve();
        },4000);
    });
}

async function evento6(){
    return new Promise(resolve => {
        console.log("alistando taza para poner agua");
        setTimeout(()=>{
            console.log("taza con agua hervida");
            resolve();
        },6000);
    });
}

async function prepararTe(){
    await evento4();
    await evento5();
    await evento6();
}


prepararTe();