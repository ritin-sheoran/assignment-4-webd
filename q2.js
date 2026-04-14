function que2() {
    var n = prompt("Enter N");
    var seed = prompt("Enter seed");

    var c = n;

    for (var i = 1; i <= 3; i++) {
        if (c % 2 == 0) {
            c = c/ 2 + seed;
        } else {
            c = c * 3 - seed;
        }
    }

    var mid = 0;

    if (c >= 100 && c <= 999) {
        mid = ((c - (c % 10)) / 10) % 10;
    }

    if (c >= 100 && c <= 999 && mid == seed) {
        alert("YES, " + c);
    } else {
        alert("NO, " + c);
    }
}