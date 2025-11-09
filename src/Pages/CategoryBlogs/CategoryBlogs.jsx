import React from "react";
import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlog/TrendingBlog";
import blogs from "../../Utils/MockData";
import './CategoryBlogs.css'
import{useState,useEffect} from 'react';
import { useParams } from "react-router-dom";
function CategoryBlogs() {
    const [currentCategory, setCurrentCategory] = useState("Travelling");
    const { category } = useParams();
    console.log('Linee 11:', category);
    useEffect(() => {
        if(category)
        {
            setCurrentCategory(category);
        }
    }, [category]);
    return (
        <>
            <Banner />
            <div className="trending-blogs-section">
                <h1>{currentCategory}</h1>
                <div className="d-flex justify-content-between align-items-center padding-10 flex-wrap">
                    <div className="card" style={{ width: '18rem' }}>
                        <img src="/Media/programming.jpg" className="card-img-top" alt="programming image" />
                        <div className="card-body">
                            <span className="btn btn-primary">Go somewhere</span>
                        </div>
                    </div>

                     <div className="card" style={{ width: '18rem' }}>
                        <img src="/Media/Health.jpg" className="card-img-top" alt="Healthimage" />
                        <div className="card-body">
                            <span className="btn btn-primary">Go somewhere</span>
                        </div>
                    </div>

                    <div className="card" style={{ width: '18rem' }}>
                        <img src="/Media/Fitness.jpg" className="card-img-top" alt="fitness image" />
                        <div className="card-body">
                            <span className="btn btn-primary">Go somewhere</span>
                        </div>
                    </div>
                    <div className="card" style={{ width: '18rem' }}>
                        <img src="/Media/cooking.jpg" className="card-img-top" alt="cooking image" />
                        <div className="card-body">
                            <span className="btn btn-primary">Go somewhere</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="trending-blogs-section">
                <h1>
                    Trending Blogs
                </h1>

                <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 col-gap-2">
                    {
                        blogs
                            .filter(blog => blog.category === currentCategory)
                            .map((blog => 
                                <TrendingBlog key={blog.id} blog={blog} />
                            ))
                    }
                  
                          
                   
                   
                </div>
            </div>

        
        </>
    )
}
export default CategoryBlogs;