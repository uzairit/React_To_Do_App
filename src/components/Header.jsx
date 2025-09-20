import icon from '../assets/icons/icons8-survey.gif'

function Header() {
  return (
        <div className="header">
            <img src={icon} alt="list-icon" />
            <h1>To-Do List</h1>
        </div>
  )
}
export default Header;