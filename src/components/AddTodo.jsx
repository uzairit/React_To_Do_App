function AddTodo({todoNameElement,add}) {
  return (
    <div className="inputDiv">
      <input type="text" ref={todoNameElement}/>
      <button onClick={add} className="btn">
        Add
      </button>
    </div>
  );
}
export default AddTodo;