function AddTodo({val,change,add}) {
  return (
    <div className="inputDiv">
      <input type="text" value={val} onChange={change} />
      <button onClick={add} className="btn">
        Add
      </button>
    </div>
  );
}
export default AddTodo;