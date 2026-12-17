const display= document.getElementById("dis");
function disp(input){
display.value=display.value+input;

}

function Cleardis(){
    display.value=" ";
}
function calcu(){
 display.value=eval(display.value);
}