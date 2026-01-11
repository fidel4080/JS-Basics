// ==========ES6 MODULE========== //

//ES6 MODULE     = An external file that contains reusable code that can be imported into other Javascript files
//                 Can contain variables, classes, functions e.t.c

//  EXAMPLE => this will be my file which will contain some math utilities

export const PI = 3.142;

export function getCircumference(radius){
        return 2 * PI * radius;
}

export function getArea(radius){
        return PI * radius * radius ;
}

export function getVolume(radius){
        return ((4/3) * PI * (Math.pow(radius, 3)));
}

