import { useState } from "react"

const Fourthcomponent = () => {

    // declare the states here 
    const [age, setAge] = useState(10)
    const [year, setYear] = useState(1988)
    const [marks, setMarks] = useState(30)
    // function to update age 
    const updateage = () =>{
        setAge(age *50000)

    }

    const updateyear = () => {
        setYear(year +3)
    }

    const updatemarks = () => {
        setMarks(marks +20)
    }
    return(
        <div>
            <h1>ReactJs useState hook</h1>
            <h2>{age}</h2>
            <button onClick={updateage}>Click to update Age</button>

            <h2>{year}</h2>
            <button onClick={updateyear}>Click to update year</button>

            <h2>{marks}</h2>
            <button onClick={updatemarks}>Click to update marks</button>

        </div>
    )
}
export default Fourthcomponent