
import './App.css'

function App() {
  
  const stories = [
    {
      id :1,
      author : "Prasanth",
      number : 7708284571
    },
    {
      id :2,
      author : "Prasanth-D",
      number : 9876543210
    }
  ]

  return (
    <>
     <List list ={stories} name="Chinnakutty"/>
    </>
  )
}




function List (props) {
  return (
   <ul>
    {props.list.map((item) => (
      <li key={item.id}>
        <span>
          <a href={item.author}>{item.author}</a>
        </span>
<span>{item.number}</span>
      </li>
    ))}

   </ul>
  )
}

export default App

