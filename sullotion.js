//prb-01
function totalFine(fare) {
    if (typeof fare !== 'number' || fare <= 0) {
        return "Invalid";
    }
    const surcharge = fare * 0.20;
    const serviceCharge = 30;
    const total = fare + surcharge + serviceCharge;
    return total;
}
//prb-02
function onlyCharacter(input) {
    if (typeof input !== 'string') {
        return "Invalid";
    }
    const cleaned = input.replace(/[^a-zA-Z]/g, '').toUpperCase();
    return cleaned;
}
//prb-03
function bestTeam(player1, player2) {
    if (typeof player1 !== 'object' || typeof player2 !== 'object' || player1 === null || player2 === null) {
        return "Invalid";
    }

    const total1 = player1.foul + player1.cardY + player1.cardR;
    const total2 = player2.foul + player2.cardY + player2.cardR;


    if (total1 < total2) {
        return player1.name;
    } else if (total2 < total1) {
        return player2.name;
    } else {
        return "Tie";
    }
}
//prb-04
function isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}
//prb-05
function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }

    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
    }

    let total = 0;
    let pass = 0;
    let fail = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
        if (marks[i] >= 40) {
            pass++;
        } else {
            fail++;
        }
    }

    const average = Math.round(total / marks.length);

    return {
        finalScore: average,
        pass: pass,
        fail: fail
    };
}