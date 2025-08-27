const play= document.getElementById("play");
play.addEventListener("click",function(){
    let a = +prompt("Nhập vào số bắt đầu:");
    let b= +prompt("Nhập vào số kết thúc:");
    if(a>b||isNaN(a)||isNaN(b)){
        alert("số kết thúc phải lớn hơn số bắt đầu, vui lòng nhập lại.");
    }
    else{
        rand= Math.floor(Math.random()*(b-a+1))+a;
while(true){ let c= +prompt("nhập số bạn đoán:");
    if(c>b||c<a){
        alert(`vui lòng nhập số trong khoảng từ ${a} đến ${b}`);
        continue;
    }
    if(rand===c)
        {  
       alert("Chúc mừng bạn đã đoán đúng,lượt chơi sẽ kết thúc.");
      break;
    }
    else if(c>rand){
    alert("Bạn đã lựa chọn sai, có thể nhập số nhỏ hơn.");
    continue;
}
    else if(c<rand){
    alert("Bạn đã lựa chọn sai, có thể nhập số lớn hơn.");
    continue;
    }}}
   
});