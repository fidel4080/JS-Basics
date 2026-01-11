// ========DATE OBJECTS==========//

//date objects        = Are objects that contain values that represent date and time.
//                      They can be changed or formatted.
//JS DATES are in the format:  YYYY-MM-DDTHH:Min:Sec:MilZ

const date = new Date();

const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const hour = date.getHours();
const minute = date.getMinutes();
const seconds = date.getSeconds();
const dayOfTheWeek = date.getDay();

console.log(date);
console.log(year);
console.log(month);    //Remember months start from 0 i.e 0 is january
console.log(day);
console.log(hour);
console.log(minute);
console.log(seconds);
console.log(dayOfTheWeek);//Remember days start from 0 i.e 0 is Sunday


//============================================================================================================================

//You can also set your own dates and time

date.setFullYear(2026);
date.setMonth(1);
date.setDate(30);
date.setHours(4);
date.setMinutes(5);
date.setSeconds(45);

console.log(date);


//======================================================================================================================================
//You can also compare dates

const date1 = new Date("2025-12-31");
const date2 = new Date("2026-01-01");

date2 > date1 ? console.log("Happy New Year") : console.log("Not yet New Year");


