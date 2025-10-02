import { useState } from "react"

export function TodoInput(props) {

    const [inputText, setInputText] = useState('');

    const handleKeyDown = (event) => {
        if(event.keyCode === 13){
            props.addList(inputText)
            setInputText('')
        } else if(event.keyCode === 40){
            props.moveSelection("down")
        } else if(event.keyCode === 38){
            props.moveSelection("up")
        }
    }

    return (
        <div className="input-container">
            <input
                className="input-box-todo" 
                type="text"
                placeholder="Enter Todo"
                value={inputText}
                onChange={e => {
                    setInputText(e.target.value)
                }}
                onKeyDown={handleKeyDown}
            />
            <button 
                className="add-btn"
                onClick={() => {
                props.addList(inputText)
                setInputText('')
            }}>+</button>
        </div>
    )
}

