const Thirdcomponent = () => {
    // variables are declared here 
    let age = 22
    let name = "Bob"
    let school = "Modcom"
    let country = "Kenya"
    let message = "I love programming"
    let goat = "Messi"
    let world_champions = "Chelsea"
     return (
        <div>
            <h1>Welcome to Thirdcomponent</h1>
            <h2>Mbappe won the world cup at {age} years old</h2>
            <h3>{name} is a good person</h3>
            <p>{name} is {age} years old</p>
            <h2>{school} is a technology institute.</h2>  
            <h1>{country} is a multiparty democratic state.</h1>
            <h3>{message}</h3>
            <h1>{goat} is the greatest footballer ever</h1>
            <h2>{world_champions} is the current club worldcup champions.</h2>
           
        </div>
     )

}
export default Thirdcomponent
