import './App.css'
import StudentComponent from './Components/StudentComponent'

function App(){
let stulist = [{name: "Rajesh", number: "1001"},{name: "Ramesh", number: " 1002"}, {name: "Ram",number:"1003"},{name: "raj", number: "1004 "}]


  return (
    <>
      <h1>Welcome to react</h1>
      {
        stulist.map((member => <StudentComponent name={member.name} number = {member.number} />))
      }
      
    </>
  )
}

export default App
