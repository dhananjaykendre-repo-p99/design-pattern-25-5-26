// userBuilder.js

const User = require("./user");

class UserBuilder {

    // Required fields
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    // Optional fields
    setAge(age) {
        this.age = age;
        return this;
    }

    setCountry(country) {
        this.country = country;
        return this;
    }

    setProfession(profession) {
        this.profession = profession;
        return this;
    }

    build() {
        return new User(this);
    }
}

module.exports = UserBuilder;