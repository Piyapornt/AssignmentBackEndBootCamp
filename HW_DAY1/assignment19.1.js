//ให้รับข้อมูลผ่านทาง input คะแนนของผู้เรียนเข้ามาผ่านทาง keyboard หากได้คะแนนตั้งแต่ 90 ขึ้นไป จะได้เกรด 4

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('คะแนน : ', (input) => {
    if (parseInt(input) > 90) {
        console.log("เกรด 4");
    }
    rl.close();
});