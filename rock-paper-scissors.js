const Score = JSON.parse(localStorage.getItem('score'))
      || {
        wins: 0,
        losses: 0,
        ties: 0
      }

      updateScore();

      let isAutoPlaying = false;
      let intervalId;
      function autoplay() {
        if(!isAutoPlaying) {
          intervalId = setInterval(function() {
            const playerMove = pickComputerMove();
            playGame(playerMove);
          }, 1000);
          isAutoPlaying = true;
        } else {
          clearInterval(intervalId);
          isAutoPlaying = false;
        }
      }

      document.body.addEventListener('keydown', (event) => {
        if(event.key === 'r') {
          playGame('rock');
        }
        else if(event.key === 'p') {
          playGame('paper');
        }
        else if(event.key === 's') {
          playGame('scissors');
        }
      })  

      function playGame(playerMove) {
        const computerMove = pickComputerMove();

        let result = '';

        if(playerMove === 'rock') {
          if(computerMove === 'rock') {
            result = 'Tie.';
          }
          else if(computerMove === 'paper') {
            result = 'You Lose.';
          }
          else if(computerMove === 'scissors') {
            result = 'You Win.';
          }
        }
        else if(playerMove === 'paper') {
          if(computerMove === 'rock') {
            result = 'You Win.';
          }
          else if(computerMove === 'paper') {
            result = 'Tie.';
          }
          else if(computerMove === 'scissors') {
            result = 'You Lose.';
          }
        }
        else if(playerMove === 'scissors') {
          if(computerMove === 'rock') {
            result = 'You Lose.';
          }
          else if(computerMove === 'paper') {
            result = 'You Win.';
          }
          else if(computerMove === 'scissors') {
            result = 'Tie.';
          }
        }
        if(result === 'You Win.') {
          Score.wins += 1;
        }
        else if(result === 'You Lose.') {
          Score.losses += 1;
        }
        else if(result === 'Tie.') {
          Score.ties += 1;
        }

        localStorage.setItem('score', JSON.stringify(Score));

        updateScore();

        document.querySelector('.js-result')
          .innerHTML = `${result}`;

        document.querySelector('.js-moves')
          .innerHTML = `You <img class="move-icon" src="images/${playerMove}-emoji.png"> <img class="move-icon" src="images/${computerMove}-emoji.png"> Computer`;

        /*alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
        Wins: ${Score.wins} Losses: ${Score.losses} Ties: ${Score.ties}`);*/
      }
      function updateScore() {
        document.querySelector('.js-score')
        .innerHTML = `Wins: ${Score.wins}, Losses: ${Score.losses}, Ties: ${Score.ties}`;
      }
      function pickComputerMove() {
        const randomNumber = Math.random();
        let computerMove = '';

        if(randomNumber >= 0 && randomNumber< 1/3) {
          computerMove = 'rock';
        }
        else if(randomNumber >= 1/3 && randomNumber < 2/3) {
          computerMove = 'paper';
        }
        else if(randomNumber >= 2/3 && randomNumber < 1) {
          computerMove = 'scissors';
        }
        return computerMove;
      }