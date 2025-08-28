function clearScreen() {
    document.getElementById("res").value = "";
}
function setScreenValue(v){
    console.log(v);
    document.getElementById("res").value += v;
}
function calculateResult(){
    const res = document.getElementById("res");
    const exp = res.value.trim();
    if (exp===""){
        res.value = 'Enter an expression';
        return;
    }
    try{
        res.value = eval(exp);
    }
    catch(err){
        res.value ='Invalid Expression';
    }
}