function que6() {
    var a = prompt("Enter no. correct ans");
    var b = prompt("Enter no. partial ans");
    var c = prompt("Enter no. wrong ans");

    var score = 3 * a + b - 2 * c;

    if (score < 0) {
        score = 0;
    }

    if (a + b + c > 50) {
        score = score - 10;
    }

    if (score >= 60) {
        alert(score + ", PASS");
    } else {
        alert(score + ", FAIL");
    }
}