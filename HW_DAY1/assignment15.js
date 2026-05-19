//แสดงข้อความ Hello ตามด้วยชื่อที่ input ออกมาบนจอและ Goodbye, ชื่อที่กรอกมา อีกบรรทัด

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('กรุณากรอกชื่อ : ', (input) => {
    console.log(`Hello ${input}`);
    console.log(`Goodbye, ${input}`);
    rl.close();
});