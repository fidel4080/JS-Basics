//Main JS file

import {PI, getCircumference, getArea, getVolume} from './mathUtil.js';

console.log(PI);
const circumference = getCircumference(7);
const Area = getArea(14);
const Volume = getVolume(21);

console.log(`The circumference is ${circumference.toFixed(2)}`);
console.log(`The Area is ${Area.toFixed(2)}`);
console.log(`The Volume is ${Volume.toFixed(2)}`);

