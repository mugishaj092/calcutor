import './App.css'
import Key from './components/key'
import { useState } from 'react'

function App() {
  const [screen, setScreen] = useState<string>('0')
  const [prev, setPrev] = useState<string | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const elements_keys = ['A/C', '+/-', '%', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '=']

  const handlePress = (key: string) => {
    if (key >= '0' && key <= '9') {
      setScreen(screen === '0' ? key : screen + key)
      return
    }

    if(key === 'A/C'){
      setScreen('0')
      setOperation(null)
      setPrev(null)
    }

    if (key == '.' && !screen.includes('.')) {
      setScreen(screen+'.')
    }

    if (key == '+/-') {
      setScreen(`${Number(screen) *-1}`)
    }

    if (['+', '-', '*', '/', '%'].includes(key)) {
      setPrev(screen)
      setOperation(key)
      setScreen('')
      return
    }

    if (key === '=' && prev && operation) {

      const prevValue = parseFloat(prev)
      const current = parseFloat(screen)
      console.log({ prevValue, current, operation })
      let result = 0

      if (operation==='+') result = prevValue + current
      if (operation==='-') result = prevValue - current
      if (operation==='*') result = prevValue * current
      if (operation === '/') result = prevValue / current
      if (operation === '%') result = prevValue - (Math.floor(prevValue / current) * current)

      setScreen(String(result))
      setPrev(null)
      setOperation(null)
    }
  }

  return (
    <>
      <div className='w-sm h-[70vh] flex flex-col justify-between gap-0 bg-gray-400/70 rounded-xl'>
        <div className='bg-white/20 max-w-full h-full m-2 rounded-lg flex items-end justify-end p-4 text-4xl'>{screen}</div>
        <div className='grid grid-cols-4 grid-rows-4 w-full gap-2 px-2 pb-2'>
          {elements_keys.map((key, index) => (
            <Key
              key={index}
              value={key}
              onPress={() => handlePress(key)}
              className={key === '0' ? 'col-span-2' : ''}
            />
          ))}
        </div>

      </div>
    </>
  )
}

export default App
