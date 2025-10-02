export function TodoList(props){

    return (
        <div>
            <li className={`list-item ${props.isSelected ? "selected" : ""}`}>
                {props.item}
                <span className="icons">
                    <i className="fa-solid fa-pen icon-edit"></i>
                    <i 
                        className="fa-solid fa-trash icon-delete"
                        onClick={() => {
                        props.deleteFn(props.index)
                    }}
                    ></i>
                </span>
            </li>
        </div>
    )
}