let a =0;
let b =1;
while( true){
let n = a + b;
a= b;
b= n;
if(n % 5 === 0){
    console.log(`số đầu tiên chia hết cho 5 trong dãy fibonanci là ${n}`);
    break;
}
}