// profile.js - My personal profile card

const firstName = "Gulo";
let age = 21;
let sessionsDone = 1;

// Additional variables
const city = "Gurjaani";
const favoriteActivity = "Reading books, writing, dancing";
let isLearningJavaScript = true;

// Change let variable
sessionsDone = 2;

// Profile card using Template Literal
const profile = `
My Profile
Name: ${firstName}
Age: ${age}
City: ${city}
Favorite Activity: ${favoriteActivity}
Sessions Done: ${sessionsDone}
Learning JavaScript: ${isLearningJavaScript}
`;

console.log(profile);

// Check variable types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof sessionsDone);
console.log(typeof city);
console.log(typeof favoriteActivity);
console.log(typeof isLearningJavaScript);
console.log(typeof profile);
