const board = document.getElementById('game-board');
const shuffleBtn = document.getElementById('shuffle');
let tiles = [];

function createTiles(initialTiles = null) {
  board.innerHTML = '';
  tiles = initialTiles || [...Array(15).keys()].map(n => n + 1).concat(null);

  tiles.forEach((num, index) => {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    if (num === null) {
      tile.classList.add('empty');
    } else {
      tile.textContent = num;
      tile.addEventListener('click', () => moveTile(index));
    }
    board.appendChild(tile);
  });
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf(null);
  const isAdjacent = (i1, i2) => {
    const row1 = Math.floor(i1 / 4), col1 = i1 % 4;
    const row2 = Math.floor(i2 / 4), col2 = i2 % 4;
    return (Math.abs(row1 - row2) + Math.abs(col1 - col2)) === 1;
  };

  if (!isAdjacent(index, emptyIndex)) return;

  [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
  createTiles(tiles);
  checkWin();
}

function shuffleTiles() {
  let shuffled = false;

  while (!shuffled) {
    const tempTiles = [...Array(15).keys()].map(n => n + 1).concat(null);
    tempTiles.sort(() => Math.random() - 0.5);
    if (isSolvable(tempTiles)) {
      shuffled = true;
      createTiles(tempTiles);
    }
  }
}

function isSolvable(arr) {
  let invCount = 0;
  for (let i = 0; i < 15; i++) {
    for (let j = i + 1; j < 15; j++) {
      if (arr[i] && arr[j] && arr[i] > arr[j]) invCount++;
    }
  }
  const emptyRow = Math.floor(arr.indexOf(null) / 4);
  return (invCount + emptyRow) % 2 === 0;
}

function checkWin() {
  for (let i = 0; i < 15; i++) {
    if (tiles[i] !== i + 1) return;
  }
  alert('🎉 Parabéns! Você resolveu o quebra-cabeça!');
}

shuffleBtn.addEventListener('click', shuffleTiles);
createTiles();
