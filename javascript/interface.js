addEventListener('DOMContentLoaded', () => {
    let squares = document.querySelectorAll('.square');
    
    squares.forEach((square) => {
        square.addEventListener('click', handleClick)
    })
})


function handleClick(event) {

    let square = event.target;
    let position = square.getAttribute('data-');

    if(gameOver == false) {    
        updateSquares(position);
    } 

    handleMove(position);
    if(gameOver == true) {
        setTimeout(()=> {
            alert(`O jogado ${player == 0 ? '2' : '1'} venceu`);
        }, 100)
    }

}

function updateSquares(position) {
    let squares = document.querySelectorAll('.square-content');
    let img = document.createElement('img');
    img.src = symbols[player];
    squares[position].appendChild(img);
}

function resetGame(){
    let imgs = document.querySelectorAll('img');

    imgs.forEach((img) => {
        img.remove();
    })

    board = Array(9).fill('');
    gameOver = false;
}