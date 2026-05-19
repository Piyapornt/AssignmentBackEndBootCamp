//รับข้อมูลผ่านทาง input คะแนนของผู้เรียนเข้ามาผ่านทาง keyboard 
//หากได้คะแนนตั้งแต่ 90 คะแนนขึ้นไปจะได้เกรด 4
//หากได้คะแนน 80 - 89 คะแนน จะได้เกรด 3
//หากได้คะแนน 70 - 79 คะแนน จะได้เกรด 2
//หากได้คะแนน 60 - 69 คะแนน จะได้เกรด 1
//หากได้คะแนนต่ำกว่า 60 คะแนน จะได้เกรด 0

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('คะแนน : ', (input) => {
    let score = parseInt(input);
    if (score >= 90) {
        console.log("เกรด 4");
    } else if (score >= 80 && score <= 89) {
        console.log("เกรด 3");
    } else if (score >= 70 && score <= 79) {
        console.log("เกรด 2");
    } else if (score >= 60 && score <= 69) {
        console.log("เกรด 1");
    } else {
        console.log("เกรด 0");
    }
    rl.close();
});