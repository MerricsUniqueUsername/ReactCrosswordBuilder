import {useEffect} from 'react'

function useKeyListen(func) {
  useEffect(() => {
    document.addEventListener("keydown", func)
    return () => {
      document.removeEventListener("keydown", func)
    }
  }, [func])
}

export default useKeyListen
