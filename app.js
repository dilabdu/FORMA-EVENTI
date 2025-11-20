const form = document.querySelector("form");
let users = [];

let ul = document.querySelector("ul");

const updateUI = (_users) => {
  ul.innerHTML = "";
  _users.forEach((user) => {
    let li = document.createElement("li");
    li.dataset.id = user.id;
    let img = document.createElement("img");
    let deleteUser = document.createElement("button");
    deleteUser.textContent = "Delete";

    deleteUser.addEventListener("click", () => {
      const parent = e.target.parentElement;
      users = users.filter((user) => {
        return user.id != parent.dataset.id;
      });
      parent.remove();
      console.log(users)
      // e.target.parentElement.remove();
    });
    img.width = 100;
    img.height = 100;
    img.style.borderRadius = "50%";
    img.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=${user.name}";
    let h3 = document.createElement("h3");
    let p = document.createElement("p");
    let h6 = document.createElement("h6");
    h3.textContent = user.name;
    p.textContent = user.email;

    li.append(img, h3, p, h6, deleteUser);

    ul.appendChild(li);
  });
};
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // ? 1 from html to js
  // const formData=new FormData(form)
  // const name=formData.get('name')
  // const email=formData.get('email')
  // const password=formData.get('password')

  // ? 2 from html to js
  // const name=form.name.value
  // const email=form.email.value
  // const password=form.password.value

  // let newUser={
  //     name,
  //     email,
  //     password,
  // };

  // ? 3 from html to js
  const formData = new FormData(form);
  let newUser = Object.fromEntries(formData);

  if(!newUser.name.trim()&&!newUser.email.trim()){
    return
  }
  users.push({ ...newUser, id: Math.random() });

  form.reset();
  updateUI(users);
});
