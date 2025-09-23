import bcrypt from "bcrypt";

const plainPassword = "test123"; // the password you want to use
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds).then(hash => {
    console.log("Insert this hash into your DB:", hash);
});