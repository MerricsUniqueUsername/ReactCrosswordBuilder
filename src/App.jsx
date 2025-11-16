import { useState, useEffect } from 'react'
import Puzzle from './components/Puzzle'
import ClueList from './components/ClueList'
import Data from './components/Data.jsx'

function App() {

  // Variables
  const [wordsAcross, setWordsAcross] = useState([])
  const [wordsDown, setWordsDown] = useState([])
  const [puzzleData, setPuzzleData] = useState(null)
  const [selection, setSelection] = useState({num: null, direction: "h"})

  return (
    <>
      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
      <div className="flex flex-row h-screen">

        <div className="w-1/2 h-full flex justify-center items-center p-4 bg-neutral-100 font-serif">
          <div className="w-full h-full border border-neutral-400 rounded-sm p-4 bg-white shadow-lg overflow-y-auto" style={{scrollbarWidth: 'thin'}}>
            <Data wordsAcross={wordsAcross} wordsDown={wordsDown} puzzle={puzzleData} />
          </div>
        </div>

        <div className="w-full h-full flex justify-center items-center p-4 bg-neutral-100">
          <div className="w-126 h-126 border border-black flex flex-col bg-white shadow-lg">
            <Puzzle size={11} updateWordsAcross={setWordsAcross} updateWordsDown={setWordsDown} updatePuzzle={setPuzzleData} updateSelection={setSelection} />
          </div>
        </div>

        <div className="w-1/2 h-full flex justify-center items-center p-4 bg-neutral-100 font-serif">
          <div className="w-full h-full border border-neutral-400 rounded-sm p-4 bg-white shadow-lg overflow-y-auto scrollbar-thin">
            <ClueList wordsAcross={wordsAcross} wordsDown={wordsDown} selection={selection}/>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
