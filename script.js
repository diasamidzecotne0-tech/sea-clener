
// ვპოულობთ HTML-ში ნარჩენების მაჩვენებელს
let counter = document.getElementById("counter");

// ვპოულობთ შეგროვების ღილაკს
let button = document.getElementById("collectBtn");

// საწყისი რაოდენობა
let collected = 0;

// როდესაც ღილაკს დავაჭერთ:
button.addEventListener("click", function() {

    // რაოდენობას ვუმატებთ 5 კილოგრამს
    collected = collected + 5;

    // ეკრანზე გამოგვაქვს ახალი რაოდენობა
    counter.textContent = collected + " კგ";

    // ღილაკის ტექსტის დროებითი შეცვლა
    button.textContent = "კიდევ შეაგროვე!";

});
