import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  let pronoun = ['the', 'our'];
  let adj = ['great', 'big'];
  let noun = ['jogger', 'racoon'];

  for(let i = 0;i< adj.length;i++){
    for(let f = 0;f< pronoun.length; f++){
      for(let r = 0;r< noun.length; r++){
        console.log(pronoun[f] + adj[i] + noun[r] + ".com");
      }
    }
  }
  //write your code here
  console.log("Hello Rigo from the console!");
};
