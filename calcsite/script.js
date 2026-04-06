let input = "";
const secretCode = "2013"; // change this to whatever code you want

function press(num){
    input += num;
    document.getElementById("display").value = input;
}

function clearDisplay(){
    input = "";
    document.getElementById("display").value = "";
}

function equals(){
    // SECRET UNLOCK
    if(input === secretCode){
        document.getElementById("display").value = "Loading...";
        setTimeout(()=>{
            window.location.href = "games.html";
        },1000);
        return;
    }

    // Normal calculator math
    try{
        input = eval(input).toString();
        document.getElementById("display").value = input;
    }catch{
        clearDisplay();
    }
}
