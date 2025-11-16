import {useState, useEffect} from 'react'
import Cell from './Cell'
import useKeyListen from '../hooks/useKeyListen'

function Puzzle({ size, updateWordsAcross, updateWordsDown, updatePuzzle, updateSelection }) {

  // Variables
  const [selected, setSelected] = useState([0, 0]) // [x, y]
  const [direction, setDirection] = useState("h")
  const [puzzle, setPuzzle] = useState(null)
  const [wordsDown, setWordsDown] = useState([])
  const [wordsAcross, setWordsAcross] = useState([])

  // Initiate puzzle
  useEffect(() => {
    let puzzle = []
    for(let i = 0; i < size; i++) {
      puzzle.push([])
      for(let j = 0; j < size; j++) {
        puzzle[i].push({"letter": "", "highlighted": false, "num": null})
      }
    }
    setPuzzle(assignNumberLabels(puzzle))
    resetWordLists(assignNumberLabels(puzzle))
  }, [])

  // Check when words change
  useEffect(() => {
    updateWordsAcross(wordsAcross)
    updateWordsDown(wordsDown)
  }, [wordsAcross, wordsDown])

  // Check when puzzle changes
  useEffect(() => {
    updatePuzzle(puzzle)
  }, [puzzle])

  // Check when selection changes
  useEffect(() => {
    const highlightedWordNums = getHighlightedWordNum()
    if(puzzle)
      updateSelection({num: direction === "h" ? highlightedWordNums.across : highlightedWordNums.down, direction: direction})
  }, [selected, direction])

  // Handle key press
  useKeyListen((e) => {

    // Type key
    if(e.key.length === 1 && e.key.match(/[a-z]/i)) {

      // Block if selected element is shaded
      if(puzzle[selected[0]][selected[1]].letter === ".") return

      setPuzzle(prev => {
        const newPuzzle = JSON.parse(JSON.stringify(prev))
        newPuzzle[selected[0]][selected[1]].letter = e.key.toUpperCase()

        // Get highlighted word nums
        let wordNums = getHighlightedWordNum()
        let downNum = wordNums.down
        let acrossNum = wordNums.across

        // Update word lists
        editWordList(acrossNum, "h", getWord(newPuzzle, acrossNum, "h"))
        editWordList(downNum, "v", getWord(newPuzzle, downNum, "v"))

        return newPuzzle
      })
      moveForward(false)
    }

    // Shade cell by typing "."
    else if(e.key === ".") {
      setPuzzle(prev => {
        let newPuzzle = JSON.parse(JSON.stringify(prev))

        // Add with symmetry
        newPuzzle[selected[0]][selected[1]].letter = newPuzzle[selected[0]][selected[1]].letter == "." ? "" : "."
        newPuzzle[size - 1 - selected[0]][size - 1 - selected[1]].letter = newPuzzle[size - 1 - selected[0]][size - 1 - selected[1]].letter == "." ? "" : "."        
        let assignedNumberLabels = assignNumberLabels(newPuzzle)
        resetWordLists(assignedNumberLabels)
        return assignedNumberLabels
      })
      moveForward()
    }

    // Handle backspace
    else if(e.key === "Backspace") {
      setPuzzle(prev => {
        const newPuzzle = JSON.parse(JSON.stringify(prev))
        if(newPuzzle[selected[0]][selected[1]].letter !== ".")
          newPuzzle[selected[0]][selected[1]].letter = ""

        // Get highlighted word nums
        let wordNums = getHighlightedWordNum()
        let downNum = wordNums.down
        let acrossNum = wordNums.across
        // Update word lists
        editWordList(acrossNum, "h", getWord(newPuzzle, acrossNum, "h"))
        editWordList(downNum, "v", getWord(newPuzzle, downNum, "v"))

        return newPuzzle
      })
      moveBack(false)
    }

    // Arrow keys
    else if(e.key === "ArrowLeft") {
      if(direction == "h") moveBack(true)
      else setDirection("h")
    }
    else if(e.key === "ArrowRight") {
      if(direction == "h") moveForward(true)
      else setDirection("h")
    }
    else if(e.key === "ArrowUp") {
      if(direction == "v") moveBack(true)
      else setDirection("v")
    }
    else if(e.key === "ArrowDown") {
      if(direction == "v") moveForward(true)
      else setDirection("v")
    }

  })

  // Functions for moving
  function moveBack(thru = true) { // Left or Up
    if(direction == "h") {
      setSelected(prev => {
        let currentVal = prev[0]
        let newVal = prev[0] - 1
        if(newVal < 0) {
          if(thru)
            newVal = size-1
          else
            newVal = currentVal
        }
        if(!thru && puzzle[newVal][prev[1]].letter === ".") return [currentVal, prev[1]]
        return [newVal, prev[1]]
      })
    }
    else {
      setSelected(prev => {
        let currentVal = prev[1]
        let newVal = prev[1] - 1
        if(newVal < 0) {
          if(thru)
            newVal = size-1
          else
            newVal = currentVal
        }
        if(!thru && puzzle[prev[0]][newVal].letter === ".") return [prev[0], currentVal]
        return [prev[0], newVal]
      })
    }
  }
  function moveForward(thru = true) { // Right or Down
    if(direction == "h") {
      setSelected(prev => {
        let currentVal = prev[0]
        let newVal = prev[0] + 1
        if(newVal >= size) {
          if(thru)
            newVal = 0
          else
            newVal = currentVal
        }
        if(!thru && puzzle[newVal][prev[1]].letter === ".") return [currentVal, prev[1]]
        return [newVal, prev[1]]
      })
    }
    else {
      setSelected(prev => {
        let currentVal = prev[1]
        let newVal = prev[1] + 1
        if(newVal >= size) {
          if(thru)
            newVal = 0
          else
            newVal = currentVal
        }
        if(!thru && puzzle[prev[0]][newVal].letter === ".") return [prev[0], currentVal]
        return [prev[0], newVal]
      })
    }
  }

  useEffect(() => {
    if (puzzle) {
      highlightCells(puzzle)
    }
  }, [selected, direction])

  // Highlight cells
  function highlightCells() {
    const newPuzzle = JSON.parse(JSON.stringify(puzzle))

    // Clear all highlights
    for(let i = 0; i < size; i++) {
      for(let j = 0; j < size; j++) {
        newPuzzle[i][j].highlighted = false
      }
    }

    // If selecting shaded cell, return
    if(newPuzzle[selected[0]][selected[1]].letter === ".") {
      setPuzzle(newPuzzle)
      return
    }

    if(direction == "h") {

      // Highlight left
      for(let x = selected[0]-1; x >= 0; x--) {
        if(newPuzzle[x][selected[1]].letter === ".") break
        newPuzzle[x][selected[1]].highlighted = true
      }
      // Highlight right
      for(let x = selected[0]+1; x < size; x++) {
        if(newPuzzle[x][selected[1]].letter === ".") break
        newPuzzle[x][selected[1]].highlighted = true
      }
    } else {

      // Highlight up
      for(let y = selected[1]-1; y >= 0; y--) {
        if(newPuzzle[selected[0]][y].letter === ".") break
        newPuzzle[selected[0]][y].highlighted = true
      }

      // Highlight down
      for(let y = selected[1]+1; y < size; y++) {
        if(newPuzzle[selected[0]][y].letter === ".") break
        newPuzzle[selected[0]][y].highlighted = true
      }
    }

    setPuzzle(newPuzzle)
  }

  // Assign number labels
  function assignNumberLabels(newPuzzle) {
    let num = 1

    for(let j = 0; j < size; j++) {
      for(let i = 0; i < size; i++) {

        // Reset
        newPuzzle[i][j].num = null

        // Check if a square can be a number if it has 2 squares expanding down or right
        if(newPuzzle[i][j].letter !== ".") {
          let isNumber = false

          // Down
          if((j == 0 || newPuzzle[i][j-1].letter === ".") &&
            (j + 1 < size && newPuzzle[i][j+1].letter !== ".")) {
            isNumber = true
          }

          // Right
          if((i == 0 || newPuzzle[i-1][j].letter === ".") &&
            (i + 1 < size && newPuzzle[i+1][j].letter !== ".")) {
            isNumber = true
          }

          if(isNumber) {
            newPuzzle[i][j].num = num
            num++
          }
        }
      }
    }
    return newPuzzle
  }

  // Get highlighted vertical and horizontal num
  function getHighlightedWordNum() {
    try {
      let x = selected[0]
      let y = selected[1]
      let wordNums = {across: null, down: null}

      // Get across number
      while(x > 0 && puzzle[x-1][y].letter !== ".") {
        x--
      }
      if(puzzle[x][y].num) wordNums.across = puzzle[x][y].num


      // Reset x, get down number
      x = selected[0]
      while(y > 0 && puzzle[x][y-1].letter !== ".") {
        y--
      }
      if(puzzle[x][y].num) wordNums.down = puzzle[x][y].num

      return wordNums
    } catch(e) {
      return {across: null, down: null}
    }
  }

  // Get word with number and direction
  function getWord(puzzle, num, dir) {
    let word = ""

    // Get starting position
    let x = 0
    let y = 0
    for(let j = 0; j < size; j++) {
      for(let i = 0; i < size; i++) {
        if(puzzle[i][j].num === num) {
          x = i
          y = j
        }
      }
    }

    // Get word
    if(dir === "h") {

      // Check for collision
      let tempX = x
      while(x > 0 && puzzle[x-1][y].letter !== ".") {
        x--
        if(puzzle[x][y].num !== null && puzzle[x][y].num !== num) {
          return null
        }
      }

      x = tempX
      while(x < size && puzzle[x][y].letter !== ".") {
        if(puzzle[x][y].letter === "") word += "_"
        else word += puzzle[x][y].letter
        x++
      }
    } else {
      // Check for collision
      let tempY = y
      while(y > 0 && puzzle[x][y-1].letter !== ".") {
        y--
        if(puzzle[x][y].num !== null && puzzle[x][y].num !== num) {
          return null
        }
      }

      y = tempY
      while(y < size && puzzle[x][y].letter !== ".") {
        if(puzzle[x][y].letter === "") word += "_"
        else word += puzzle[x][y].letter
        y++
      }
    }
    return word
  }

  // Reset word lists
  function resetWordLists(puzzle) {
    let downList = []
    let acrossList = []
    for(let j = 0; j < size; j++) {
      for(let i = 0; i < size; i++) {
        if(puzzle[i][j].num) {
          // Across
          if((i == 0 || puzzle[i-1][j].letter === ".") &&
            (i + 1 < size && puzzle[i+1][j].letter !== ".")) {
            let word = getWord(puzzle, puzzle[i][j].num, "h")
            if (word)
              acrossList.push({"word": word, "num": puzzle[i][j].num})
          }
          // Down
          if((j == 0 || puzzle[i][j-1].letter === ".") &&
            (j + 1 < size && puzzle[i][j+1].letter !== ".")) {
            let word = getWord(puzzle, puzzle[i][j].num, "v")
            if (word)
              downList.push({"word": word, "num": puzzle[i][j].num})
          }
        }
      }
    }

    // Sort lists by number
    acrossList.sort((a, b) => a.num - b.num)
    downList.sort((a, b) => a.num - b.num)

    setWordsAcross(acrossList)
    setWordsDown(downList)
  }

  // Edit word list without resetting entire list
  function editWordList(num, dir, newWord) {
    let list = dir === "h" ? wordsAcross : wordsDown
    let newList = list.map(item => {
      if(item.num === num) {
        return {"word": newWord, "num": num}
      }
      return item
    })
    if(dir === "h") {
      setWordsAcross(newList)
    } else {
      setWordsDown(newList)
    }
  }

  // Handle clicking cell
  function handleClickCell(pos) {

    // Set selected cell
    setSelected(pos)

    // Switch directions if same cell
    if(selected[0] === pos[0] && selected[1] === pos[1]) {
      setDirection((prev) => {
        if(prev === "h") return "v"
        return "h"
      })
    }
  }

  return (
    <>
      {puzzle && [...Array(size)].map((_, row_idx) => 

        <div key={row_idx} className="w-full h-full flex">

          {[...Array(size)].map((_, col_idx) =>
            <div key={col_idx} className="w-full h-full" onClick={() => handleClickCell([col_idx, row_idx])}>
              <Cell 
                selected={selected}
                direction={direction}
                value={puzzle[col_idx][row_idx]}
                x={col_idx} 
                y={row_idx} 
                key={col_idx} 
              />
            </div>
          )}

        </div>
      )}
    </>
  )
}

export default Puzzle