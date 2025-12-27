///////////////////////////////////////////  (Question 1)  ////////////////////////////////////////////////

function check(){
    var num = document.getElementById("number").value;
    var text = document.getElementById("txt");
    if ((num % 2) == (0)) {
        text.innerText = "عدد وارد شده (زوج) می‌باشد";
        text.style.color = "#1cd615ff";
    } else {
        text.innerText = "عدد وارد شده (فرد) می‌باشد";
        text.style.color = "#d61525ff";
    }
}

///////////////////////////////////////////  (Question 2)  ////////////////////////////////////////////////

function sum(){
    var num1 = Number(document.getElementById("number1").value);
    var temp = 0;
    if(num1 > 0){
        for (let index = num1; index > 0; index--) {
        temp += index; 
        }
    } else{
        alert("عدد حسابی وارد کنید")
    }

    document.getElementById("number2").value = temp;
}

///////////////////////////////////////////  (Question 3)  ////////////////////////////////////////////////


function star(){

    var num = Number(document.getElementById("number").value);

    let star = "" ; 

    for (let index = 1; index <= num; index++) {
        
        star += "*".repeat(index) + "\n";

    }
    
    document.getElementById("star").innerText = star;
}

///////////////////////////////////////////  (Question 4)  ////////////////////////////////////////////////


function check2(){

    let count3 = 0, count7 = 0, count3_7 = 0;
    
    for (let index = 0; index <= 100; index++) {
        let Count3 = index;
        let Count7 = index;
        let Count3_7 = index;

        if (       ((Count3_7 % 3) != 0)   &&   ((Count3_7 % 7) != 0)      ) {
            count3_7 ++;
        }
        if (    (Count3 % 3) != 0    ) {
            count3 ++;        
        }
        if (    (Count7 % 7) != 0    ) {
            count7 ++;        
        }       
        
    }

    document.getElementById("par").innerHTML = "در بین اعداد (۰) تا (۱۰۰) تعدادی اعدادی که : <br> بر (۳) بخش پذیر نیستند برابر است با : " + count3 + "<br> بر (۷) بخش پذیر نیستند برابر است با : " + count7 +"<br> بر (۳) یا (۷) بحش پذیر نیستند برابر است با : " + count3_7;

}