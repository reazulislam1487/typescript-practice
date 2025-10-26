{
  let firstName: string | number;
  let lastName: string | number;
  let fullName: string | number;
  firstName = "Reaz";
  lastName = "Islam";
  fullName = firstName.concat(" ", lastName);
  //   console.log(fullName);
}
// ? Union Type
{
  let fullName: string[];
  //   different way
  let arr: Array<number>;
  fullName = ["Reaz", "islam"];
  arr = [1, 2];
  // console.log(fullName[0]);
}

// ?tuple Type

// Class
class User {
  userName: string;
  age: number;
  constructor(name: string, age: number) {
    this.userName = name;
    this.age = age;
  }
  display() {
    console.log(`This is ${this.userName} and his age is ${this.age }`);
  }
}
const user = new User("Reaz", 26);
console.log(user.display());
