// How to fetch a json file //
// response.json also returns a promise

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach((value => {
        console.log(value.age);
    })))