// user.js

class User {

    constructor(builder) {
        this.name = builder.name;
        this.email = builder.email;
        this.age = builder.age;
        this.country = builder.country;
        this.profession = builder.profession;
    }

    getDetails() {
        return `
Name: ${this.name}
Email: ${this.email}
Age: ${this.age}
Country: ${this.country}
Profession: ${this.profession}
        `;
    }
}

module.exports = User;