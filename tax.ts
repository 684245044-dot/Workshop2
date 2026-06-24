let income: number =  15000;
console.log(`income: ${income}`);

//คำนวณรายได้ต่อปี
let yincome: number = income * 12;
console.log(`รายได้ต่อปี: ${yincome}บาท`);
// รายได้ต่อปี น้อยกว่า 100,000 อัตราภาษี 5%
// รายได้ต่อปี =100,000<200,000 อัตราภาษี 7%
// รายได้ต่อปี =200,000<500,000 อัตราภาษี 10%
// รายได้ต่อปี =รายได้ต่อปีมากกว่าหรือเท่ากับ 500,000 อัตราภาษี 12%
//เเสดงผลลัพธ์อัตราภาษีที่ต้องเสีย
let rate: number;
if (yincome < 100000) {
    rate = 0.05;
}else if (yincome < 200000) {
    rate = 0.07;
}else if (yincome < 500000) {
    rate = 0.10;
}else {
    rate = 0.12;
}
console.log("อัตราภาษีที่ต้องชำระ: %f % ",rate.toFixed(2));
let tax: number = yincome * rate;
console.log(`ภาษีที่ต้องชำระ: ${tax}บาท`);
