const Home = () => {
    return(
        <div>
            <h1>Welcome to Kenya</h1>
            <p>Kenya is a beautiful country in east africa known for its rich culture, wildlife and natural beauty</p>
            <h1 className="text-primary 6 ">Capital city</h1>
            <p>Nairobi is the capital and largest city of kenya</p>
            <h1 className="text-primary">Official languages</h1>
            <p>English and kiswahili are official languages</p>
            <h1 className="text-primary">Tourist attractions</h1>
            <ul>
                <li>Maasai Mara</li>
                <li>Mount Kenya</li>
                <li>Diani beach</li>
            </ul>
            <input type="submit" value="Learn More" className="btn btn-success text-white m-1"/> 
            <input type="submit" value="Visit Kenya" className="btn btn-primary text-white m-1"/> 
            <input type="submit" value="Contact" className="btn btn-danger text-white m-1"/> 

            <section>
                <div className="bg-dark p-4"> 
                    <h1 className="text-warning">Why visit Kenya?</h1>
                    <p className="text-white">Kenya offers breathtaking scenary, diverse wildlife, beautiful beaches and welcoming people. It is one of Africa's top travel destinations.</p>
                    <h2 className="text-info">Fun facts</h2>
                    <p className="text-white">Kenya is home to the famous Great Migration, over 40 ethnic groups and some of the world's greatest long-distance runners.</p>
                    <input type="submit" value="Discover More" className="btn btn-warning text-dark" />
                </div>
            </section>


        </div>

        
    )
}
export default Home