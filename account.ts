export{};
let status: string = "ปกติ";
let payment: number = 10000;
console.log(`สถานะ: ${status}`);
console.log(`ยอดชำระ: ${payment}บาท`);

if (status === "ปกติ" && payment > 5000) {
    console.log("ท่านได้รับการเลื่อนขั้นสถานะบัตรทอง");
}else if (status !== "ปกติ" && payment >= 5000) {
    console.log("ท่านได้รับการเพิ่มวงเงิน");
}else{
    console.log("บัตรของท่านมีปัญหา กรุณาติดต่อเจ้าหน้าที่");
}