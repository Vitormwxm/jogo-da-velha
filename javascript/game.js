let board = Array(9).fill('');
let player = 0;
let symbols = {
    0: 'img/x.png',
    1: 'img/circulo.png'
}
let gameOver = false;

function handleMove(position) {

    if(gameOver) {
        return;  
    }

    if(gameOver == false) {
        if(board[position] == '') {
            board[position] = symbols[player];
       
            if(player == 0) {
                player = 1;
            } else {
                player = 0;
            }
        }
    }

    gameOver = isWinner();
    
    return gameOver;
}

function isWinner(){

    let winnerCondition = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for(let i = 0; i < winnerCondition.length; i++) {
        let sequence = winnerCondition[i];
          
        let position1 = sequence[0];
        let position2 = sequence[1];
        let position3 = sequence[2];

        if(board[position1] == board[position2] && board[position1] == board[position3] && board[position1] != '') {        
            return true;
        }
    }

    return false;
}