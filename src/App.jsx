import { useState, useEffect } from 'react'
import './App.css'
import {TodoInput} from './Components/TodoInput'
import { TodoList } from './Components/TodoList';

function App(){
  const [listTodos, setListTodos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const addList = (inputText) => {
    if(inputText != ''){
      setListTodos([...listTodos, inputText]);
    } else {
      alert('kindly enter a TODO')
    }
  }

  const deleteFn = (key) => {
    // Create a shallow copy of the array so we don’t mutate React state directly.
    // Since our todos are strings (primitives), shallow copy is enough.
    let newListTodo = [...listTodos];   

    // Remove one element at the given index.
    // This mutates *only* newListTodo, not the original listTodos.
    newListTodo.splice(key, 1);         

    // Update state with the modified copy.
    // React now sees a new array reference and re-renders the UI.
    // Original listTodos remains untouched until React replaces it with this one i.e newListTodo
    setListTodos([...newListTodo]);          
  }

  const moveSelection = (direction) => {
    setSelectedIndex(prev => {
        if(direction === "down") {
          console.log(`pressed down key`);
          
            return Math.min(prev + 1, listTodos.length - 1);
        } else {
            console.log(`pressed upper key`);
            
            return Math.max(prev - 1, 0);
        }
    });
  }

  useEffect(() => {
    const handleKey = (event) => {
      if(event.keyCode == 46){
        deleteFn(selectedIndex);
      }
    }
    window.addEventListener("keydown", handleKey)

    // cleanup
    return () => window.removeEventListener("keydown", handleKey)
  }, [selectedIndex, listTodos])


  return (
    <div className='main-container'>
      <div className='center-container'>
          <TodoInput addList={addList} moveSelection={moveSelection}/>
          <h1 className='app-heading'>My ToDo's</h1>
          <hr />
          { listTodos.map((listItem, i) => {
            return (
              <TodoList
                key={i}
                index={i}
                item={listItem}
                deleteFn={deleteFn}
                isSelected={i === selectedIndex}
            />
            )
          })}
      </div>
        
    </div>
  )
}

export default App
