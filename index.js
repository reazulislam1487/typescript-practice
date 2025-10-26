{
    var firstName = void 0;
    var lastName = void 0;
    var fullName = void 0;
    firstName = "Reaz";
    lastName = "Islam";
    fullName = firstName.concat(" ", lastName);
    //   console.log(fullName);
}
// ? Union Type
{
    var fullName = void 0;
    //   different way
    var arr = void 0;
    fullName = ["Reaz", "islam"];
    arr = [1, 2];
    // console.log(fullName[0]);
}
// ?tuple Type
// Class
var User = /** @class */ (function () {
    function User(name, age) {
        this.userName = name;
        this.age = age;
    }
    User.prototype.display = function () {
        console.log("This is ".concat(this.userName, " and his age is ").concat(this.age));
    };
    return User;
}());
var user = new User("Reaz", 26);
console.log(user.display());
