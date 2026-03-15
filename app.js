// 1-topshiriq

// setTimeout(() => {
//   console.log("Salom, dunyo!");
// }, 3000);

// 2-topshiriq

// console.log("Buyurtma qabul qilindi");

// setTimeout(() => {
//   console.log("Tayyorlanmoqda...");
// }, 2000);

// setTimeout(() => {
//   console.log("Tayyor!");
// }, 4000);

// 3-topshiriq

// setTimeout(() => {
//   console.log("Sessiya tugaydi, sahifani yangilang!");
// }, 5000);

// 4-topshiriq

// let son = 1;

// let interval = setInterval(() => {
//   console.log(son);

//   if (son === 5) {
//     clearInterval(interval);
//     console.log("Tugadi!");
//   }

//   son++;
// }, 1000);

// 5-topshiriq

// let vaqt = setInterval(() => {
//   let now = new Date();
//   console.log(now.toLocaleTimeString());
// }, 1000);

// setTimeout(() => {
//   clearInterval(vaqt);
//   console.log("Soat to'xtatildi.");
// }, 5000);

// 6-topshiriq

// setTimeout(() => {
//   console.log("5...");
// }, 1000);

// setTimeout(() => {
//   console.log("4...");
// }, 2000);

// setTimeout(() => {
//   console.log("3...");
// }, 3000);

// setTimeout(() => {
//   console.log("2...");
// }, 4000);

// setTimeout(() => {
//   console.log("1...");
// }, 5000);

// setTimeout(() => {
//   console.log("Uchdi!");
// }, 6000);

// 7- topshiriq

// console.log("TO'XTANG!");

// setTimeout(() => {
//   console.log("Tayyor bo'ling...");
// }, 3000);

// setTimeout(() => {
//   console.log("YURING!");
// }, 4000);

// 8 - topshiriq

// let xabar = setTimeout(() => {
//   console.log("Xabar yuborildi");
// }, 5000);

// function bekorQilish() {
//   clearTimeout(xabar);
//   console.log("Xabar bekor qilindi!");
// }
//9 - topshiriq

// let vaqt = 10;

// let timer = setInterval(() => {
//   console.log(" Qoldi: " + vaqt + " soniya");
//   vaqt--;
// }, 1000);

// setTimeout(() => {
//   clearInterval(timer);
//   console.log("Vaqt tugadi!");
// }, 10000);

//10 - topshiriq

// let progress = 0;

// let yuklash = setInterval(() => {
//   progress += 10;
//   console.log("Yuklanmoqda: " + progress + "%");

//   if (progress === 100) {
//     clearInterval(yuklash);
//     console.log(" Yuklandi!");
//   }
// }, 500);