import './Banner.css'
function Banner() {
    return (
        <div className="banner-container">
        <div className="banner-text">
            <h1>Welcome to OurBlogs</h1>
            
        </div>
        <img src= "/Media/Banner.jpg" alt="" width={'100%'} height={'750px'} style={{objectFit:'cover'}}/>
        </div>
    )
}

export default Banner