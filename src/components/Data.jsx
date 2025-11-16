function ClueList({ wordsAcross, wordsDown, puzzle }) {

  function getWordLengthFrequency() {
    let lengthFreq = {}
    let allWords = [...wordsAcross, ...wordsDown]
    allWords.forEach(wordObj => {
      let len = wordObj.word.length
      if(lengthFreq[len]) {
        lengthFreq[len] += 1
      } else {
        lengthFreq[len] = 1
      }
    })
    return lengthFreq
  }

  return (
    <>
      <div className="w-full h-full p-2 flex flex-col">
        <h2 className="text-2xl font-bold">Data</h2>
        <div className="w-full">


          <div className="border-t border-neutral-300 my-2"></div>
          <div className="flex justify-between">
            <span className="font-bold">Puzzle size</span>
            <span>{puzzle ? `${puzzle.length} x ${puzzle[0].length}` : "0 x 0"}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">Shaded areas</span>
            <span>{puzzle ? puzzle.flat().filter(cell => cell.letter === ".").length : 0}</span>
          </div>

          <div className="border-t border-neutral-300 my-2"></div>
          <div className="flex justify-between">
            <span className="font-bold">Across words</span>
            <span>{wordsAcross.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">Down words</span>
            <span>{wordsDown.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">Total words</span>
            <span>{wordsAcross.length + wordsDown.length}</span>
          </div>
          <div className="border-t border-neutral-300 my-2"></div>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-neutral-200">
                <th className="text-left py-1 px-2">Length</th>
                <th className="text-left py-1 px-2">Frequency</th>
              </tr>
            </thead>

            <tbody>
              {Object.entries(getWordLengthFrequency()).map(([length, freq], index) => (
                <tr
                  key={length}
                  className={index % 2 === 0 ? "bg-neutral-100" : "bg-neutral-50"}
                >
                  <td className="py-1 px-2">{length}</td>
                  <td className="py-1 px-2">{freq}</td>
                </tr>
              ))}
            </tbody>
          </table>



        </div>
      </div>
    </>
  )
}

export default ClueList