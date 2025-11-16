import {useEffect} from 'react'

function ClueList({ wordsAcross, wordsDown, selection }) {

  function scrollToSelection() {
    const elementId = `clue-${selection.direction}-${selection.num}`
    const element = document.getElementById(elementId)
    if(element) {
      element.scrollIntoView({behavior: "smooth", block: "center"})
    }
  }

  // Scroll to selection when it changes
  useEffect(() => {
    scrollToSelection()
  }, [selection])

  return (
    <>
      <div className="w-full h-full p-2 flex flex-col">
        <div className="w-full">
          <h2 className="text-lg font-bold mb-2">Across</h2>
          <div>
            {wordsAcross.map((item, index) => (
              <div 
              key={item.num} 
              className={`p-1 flex ${selection.direction === "h" && selection.num === item.num ? "bg-indigo-200!" : ""}`}
              id={`clue-h-${item.num}`}
              >
                <div className="font-bold w-9">{item.num}.</div>
                <span>{item.word}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full">
          <h2 className="text-lg font-bold mb-2 mt-4">Down</h2>
          <div>
            {wordsDown.map((item) => (
              <div 
              key={item.num} 
              className={`p-1 flex ${selection.direction === "v" && selection.num === item.num ? "bg-indigo-200!" : ""}`}
              id={`clue-v-${item.num}`}
              >
                <div className="font-bold w-9">{item.num}.</div>
                <span>{item.word}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default ClueList