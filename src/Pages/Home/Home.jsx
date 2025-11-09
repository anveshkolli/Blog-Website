import React from "react";
import './Home.css'
import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlog/TrendingBlog";
import blogs from "../../Utils/MockData";
import { Link } from "react-router-dom";
function Home() {
    return (
        <>
            <Banner />
            <div className="my-2">
                <h1>Read blogs from</h1>
                <div className="d-flex justify-content-between align-items-center padding-10 flex-wrap">
                    <Link to={"/Blogs/Programming"} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{ width: '18rem' }}>
                            <img src="/Media/programming.jpg" className="card-img-top" alt="programming image" />
                            <div className="card-body">
                                <span className="btn btn-primary">Go somewhere</span>
                            </div>
                        </div>
                    </Link>
                    <Link to={"/Blogs/Health"} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{ width: '18rem' }}>
                            <img src="/Media/Health.jpg" className="card-img-top" alt="Healthimage" />
                            <div className="card-body">
                                <span className="btn btn-primary">Go somewhere</span>
                            </div>
                        </div>
                    </Link>
                    <Link to={"/Blogs/Workouts"} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{ width: '18rem' }}>
                            <img src="/Media/Fitness.jpg" className="card-img-top" alt="fitness image" />
                            <div className="card-body">
                                <span className="btn btn-primary">Go somewhere</span>
                            </div>
                        </div>
                    </Link>
                    <Link to={"/Blogs/Cooking"} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{ width: '18rem' }}>
                            <img src="/Media/cooking.jpg" className="card-img-top" alt="cooking image" />
                            <div className="card-body">
                                <span className="btn btn-primary">Go somewhere</span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            <div className="trending-blogs-section">
                <h1>
                    Trending Blogs
                </h1>

                <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 col-gap-2">
                    {
                        blogs.map((blog =>
                            <TrendingBlog key={blog.id} blog={blog} />
                        ))
                    }




                </div>
            </div>




        </>
    )
}
export default Home;