function calculate() {
    let figure1 = Number(document.getElementById("figure1").value);
    let figure2 = Number(document.getElementById("figure2").value);

    if (isNaN(figure1) || isNaN(figure2)) {
        document.getElementById("result").innerHTML = "Please enter both figures";
        return;
    }

    let average = (figure1 + figure2) / 2;

    let result = (figure1 + figure2 + average) / 3;

    document.getElementById("result").innerHTML = 
        "Result: " + result;
}

function clearResult() {
    document.getElementById("figure1").value = "";
    document.getElementById("figure2").value = "";
    document.getElementById("result").innerHTML = "Result:";
}