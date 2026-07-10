const About = () => {
    return(
        <section>
            <div className="bg-dark p-4">
                <h2 className=" text-white text-center">Kenyan Nganya Culture</h2>
                <p className="text-white">Nganya are customized public service vehicles that have become a symbol of creativity, entertainment and youth culture in Kenya.</p>
                <input type="submit" value="View Gallery" className="btn btn-white text-dark bg-white" />
            </div><br />
            <div className="bg-danger p-4">
                <h2 className=" text-white text-center">Creative Artwork</h2>
                <p className="text-white">Every Nganya features unique graffiti, murals and artwork inspired by musicians,football stars, movies and popular culture.</p>
                 <input type="submit" value="See Designs" className="btn btn-dark text-white " />

            </div><br />
            <div className="bg-success p-4">
                <h2 className=" text-white text-center">Music & Entertainment</h2>
                <p className="text-white">Powerful speakers, DJs, LED lights and exciting playlists make many nganyas feel like moving entertainment lounges.</p>
                 <input type="submit" value="Listen Now" className="btn btn-warning text-dark " />
            </div><br />

            <div className="bg-white p-4">
                <h2 className=" text-danger text-center">Why Kenyan's love Nganya's .</h2>
                <p className="text-dark">Nganyas combine transport,fashion, music and art into a unique experience that reflects Kenya's vibrant urban lifestyle.</p>
                 <input type="submit" value="Learn More" className="btn btn-success text-white " /> 
            </div>


            <div className="bg-dark p-4">
                <h2 className=" text-white text-center">A Kenyan Identity</h2>
                <p className="text-white">Today, nganyas are recognized across the country and by visitors from around the world as a unique part of Kenyan culture and innovation</p>
                 <input type="submit" value="Explore Kenya" className="btn btn-danger text-white " /> 
            </div>

            


        </section>

    )
}
export default About