function Cell({x, y, selected, direction, value}) {

  const isSelected = (selected[0] === x && selected[1] === y)
  const isHighlighted = value.highlighted

  // Determine highlight color
  const baseStyle = "w-full h-full border-[0.5px] border-black"
  let finalStyle = baseStyle

  if (value.letter === ".") {
    finalStyle += isSelected ? " bg-indigo-900" : " bg-black"
  } else if (isSelected) {
    finalStyle += " !bg-indigo-400"
  } else if (value.highlighted) {
    finalStyle += " bg-indigo-100"
  } else {
    finalStyle += " bg-white" // default background
  }

  return (
    <>
      <div className={finalStyle}>
        <div className="flex justify-center items-center w-full h-full text-lg relative select-none">
          {value.letter !== "." ? value.letter : ""}

          <div className="absolute top-0 left-px text-[12px]">
            {value.num}
          </div>
        </div>
      </div>
    </>
  )
}

export default Cell