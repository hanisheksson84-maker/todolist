import { useState } from 'react'

function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  function handleAdd() {
    if (text.trim() === '') return
    onAdd(text.trim())
    setText('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="todo-input-row">
      <input
        className="ds-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new todo..."
      />
      <button className="btn btn-primary" onClick={handleAdd}>Add</button>
    </div>
  )
}

export default TodoInput
