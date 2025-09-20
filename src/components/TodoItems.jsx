function TodoItems({ todos, del, edit }) {
  return (
    <div>
      <ul>
        {todos.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button id="index" className="del" onClick={() => del(index)}>
              <i className="fa-solid fa-minus"></i>
            </button>
            <button id="index" className="edit" onClick={() => edit(index)}>
              <i className="fa-solid fa-pen-to-square"></i>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TodoItems;