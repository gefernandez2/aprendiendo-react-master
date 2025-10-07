import { useState, useEffect } from 'react'
import './App.css'
import confetti from 'canvas-confetti'
import { Square } from './components/Square.jsx'
import { Turns } from './constants.js'
import { checkWinnerFrom, checkEndGame } from './logic/board.js'
import { WinnerModal } from './components/WinnerModal.jsx'
import { saveGameToStorage, resetGameStorage } from './logic/storage/index.js'


function App() {

  const [board, setBoard] = useState(() =>{
    const boardFromStorage = window.localStorage.getItem('board')
    return boardFromStorage ? JSON.parse(boardFromStorage) : Array(9).fill(null)
  })

  const [turn, setTurn] = useState(() =>{
    const turnFromStorage = window.localStorage.getItem('turn')
    return turnFromStorage ?? Turns.X
  })

  const [winner, setWinner] = useState(null) // null: no hay ganador, false: empate, 'X' o 'O': hay un ganador|

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(Turns.X)
    setWinner(null)
    resetGameStorage()
  } 

  const updateBoard = (index) => {
    if(board[index] || winner) return // si la posicion del tablero ya tiene algo, no hacer nada
    const newBoard = [...board] // spreed operator: crea una copia superficial del array
    newBoard[index] = turn
    // Actualizar el estado del tablero
    setBoard(newBoard)
    // Cambiar el turno
    const newTurn = turn === Turns.X ? Turns.O : Turns.X
    setTurn(newTurn)
    // Guardar la partida
    saveGameToStorage({board: newBoard, turn: newTurn})

    // Revisar si hay un ganador
    const newWinner = checkWinnerFrom(newBoard)
    if(newWinner) {
      setWinner(newWinner)
      confetti()
    } else if(checkEndGame(newBoard)) {
      setWinner(false) // empate
    }
  }

  useEffect(() => { console.log('useEffect winner') }, [winner])

  return (
    <main className='board'>
      <h1>Tic-Tac-Toe</h1>
      <button onClick={resetGame}>Reiniciar juego</button>
      <section className='game'>
        {
          board.map((square, index) => {
            return (
              <Square key={index} index={index} updateBoard={updateBoard}>
                {square}
              </Square>
            ) 
          })
        }
      </section>

      <section className="turn">
        <Square isSelected={turn === Turns.X}>{Turns.X}</Square>
        <Square isSelected={turn === Turns.O}>{Turns.O}</Square>
      </section>

      <WinnerModal winner={winner} resetGame={resetGame}/>
    </main>
  )
}

export default App
