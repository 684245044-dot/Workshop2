export {};
let student: string[] = ["mark", "santa", "john", "peter", "james"];
let mark: number[] = [84, 75, 64, 58, 74];
student.push("mike");
mark.push(54);
for(let i = 0; i < 6; i++) {
    console.log(`${student[i]}, สอบได้ : ${mark[i]} คะแนน`);
}
student.pop();
student.forEach((name, index) => {
console.log(`นักเรียนคนที่ ${index+1}: ${name}`);
});
