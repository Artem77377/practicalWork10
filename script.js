  let correct = false;
  let person;
  let win = false;
  let arr = new Array('🍎', '🍋', '🍇', '💸', '🍒', '🍀');
  let result = new Array(9);
  count = 0;
  do {
    person= prompt("Будь ласка, введіть своє ім'я", "Артем");
    if(person === null || person.trim() ==="" ){
    }
    else correct = true; 
  }
  while(!correct);
  const text = document.getElementById("text");
  text.innerHTML = "Зіграємо, "+ person+ '?';

  const score = document.getElementById("score");
  score.innerHTML = "Спроба: 0 з 3<br>ㅤ";

  const div = document.createElement("container");

  const user = document.getElementsByClassName("user");

  const button = document.getElementById("button");


  score.style.cssText = 'color: red'

  button.onclick = () => calculate();
  function calculate() {
    for(let i of user){
      i.classList.remove("win");
      i.classList.remove("spin");
    }
    
    if(count == 3 || win == true){
      count = 0;
      win = false;
    }

for(let i = 0; i < result.length; i++){
  switch (Math.floor((Math.random() * 6) + 1)) {
case 1: document.getElementById(i).innerHTML = arr[0]; result[i] = 1; break;
case 2: document.getElementById(i).innerHTML = arr[1]; result[i] = 2; break;
case 3: document.getElementById(i).innerHTML = arr[2]; result[i] = 3; break;
case 4: document.getElementById(i).innerHTML = arr[3]; result[i] = 4; break;
case 5: document.getElementById(i).innerHTML = arr[4]; result[i] = 5; break;
case 6: document.getElementById(i).innerHTML = arr[5]; result[i] = 6; break;
}
setTimeout(() => {
  document.getElementById(i).classList.add("spin");           
}, i * 100);
}
    for(let i = 0; i < result.length; i+=3){
      if(result[i] == result[i+1] && result[i] == result[i+2]){
        win = true;
        setTimeout(() => {
          document.getElementById(i).classList.remove("spin");
          document.getElementById(i+1).classList.remove("spin");
          document.getElementById(i+2).classList.remove("spin");
          document.getElementById(i).classList.add("win");
          document.getElementById(i+1).classList.add("win");
          document.getElementById(i+2).classList.add("win");             
        }, 1000);
      } 
    }
    count++;
    score.innerHTML = "Спроба "+ count + " з 3<br>ㅤ";
    if(count == 3 && win == false) score.innerHTML += "На жаль, Ви програли(";
    else if(win == true){
      score.innerHTML += "Вітаю, Ви перемогли!";
      win = true;
    } 
  }