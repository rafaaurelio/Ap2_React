import ads from "../assets/ads.jpg"
function Header (){
    return(

        <div className="header">
            <h1>Entrevero da ADS</h1>
            <img src={ads} alt="" />
        </div>
        
    )
}

export default Header;