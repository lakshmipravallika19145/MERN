const score=JSON.parse(localStorage.getItem('score'))||{wins:0, losses:0, ties:0};
    updateScore();
function playGame(playerMove){
let computerMove=pickComputerMove();
let result='';
if(playerMove==='paper'){
    if(computerMove==='rock'){
        result='you won.';
        }
    else if(computerMove==='scissors'){
        result='computer won.';
        }
    else{
       result='Tie.';
        }
}
else if(playerMove==='scissors'){

    if(computerMove==='rock'){
        result='computer won.';
        }
    else if(computerMove==='scissors'){
        result='Tie.';
        }
    else{
        result='you won.';
        }
}
else{
    if(computerMove==='rock'){
        result='Tie.';
        }
    else if(computerMove==='scissors'){
       result='you won.';
        }
    else{
        result='computer won.';
        }
}
if(result==='you won'){
    score.wins++;
}
else if(result==='computer won'){
    score.losses++;
}
else{
    score.ties++;
}

 document.querySelector('.js-result').innerText=`${result}`;
 document.querySelector('.js-moves').innerHTML=`you <img class="move-icon" src="images/${playerMove}-emoji.png">  computer <img class="move-icon" src="images/${computerMove}-emoji.png">`;
 updateScore();
 localStorage.setItem('score',JSON.stringify(score));

  }
function pickComputerMove(){
    const randomNumber=Math.random();
    let computerMove='';
    if(randomNumber>=0 && randomNumber<1/3){
        computerMove='rock';
    }
    else if(randomNumber>=1/3 && randomNumber<2/3){
        computerMove='scissors';
    }
    else{
        computerMove='paper';
    }
    return computerMove;
}
function updateScore(){
document.querySelector('.js-score').innerText=`wins: ${score.wins} losses: ${score.losses} tie: ${score.ties}`;   
   }