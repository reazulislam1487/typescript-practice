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
  console.log(fullName[0]);
}

// ?tuple Type











