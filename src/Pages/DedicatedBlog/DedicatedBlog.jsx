import './DedicatedBlog.css';
import Banner from '../../Components/Banner/Banner';
import { useState,useEffect } from 'react';
import blogs from '../../Utils/MockData';
import { useParams } from 'react-router-dom';
import TrendingBlog from '../../Components/TrendingBlog/TrendingBlog';

function DedicatedBlog() {
    const { id } = useParams();
    const [blogData, setBlogData] = useState(null);
    
    useEffect(() => {
        if(id) {
            const blogId = parseInt(id);
            setBlogData(blogId);
            // Scroll to top when blog changes
            window.scrollTo(0, 0);
        }
    }, [id]);
    
    if (!blogData) {
        return <div>Loading...</div>;
    }
    
    const blogToDisplay = blogs.find(blog => blog.id === blogData);
    
    if (!blogToDisplay) {
        return <div>Blog not found</div>;
    }
    
    // Get ALL blogs except the current one
    const allOtherBlogs = blogs.filter(blog => blog.id !== blogData);
    
    // Get related blogs from same category
    const relatedBlogs = blogs.filter(blog => 
        blog.category === blogToDisplay.category && blog.id !== blogData
    );
    
    return (
        <>
            <Banner />
            <div className="container my-4">
                <div className="row">
                    <div className="col-lg-8">
                        <h1>{blogToDisplay.title}</h1>
                        <h6 className="text-muted mb-3">{blogToDisplay.category}</h6>
                        <p style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>{blogToDisplay.content}</p>
                    </div>
                </div>
            </div>

            {/* Show Related Blogs from same category if they exist */}
            {relatedBlogs.length > 0 && (
                <div className="trending-blogs-section container my-5">
                    <h2 className="mb-4">More from {blogToDisplay.category}</h2>
                    <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 col-gap-2">
                        {
                            relatedBlogs.map((blog => 
                                <TrendingBlog key={blog.id} blog={blog} />
                            ))
                        }
                    </div>
                </div>
            )}

            {/* Show All Other Blogs */}
            <div className="trending-blogs-section container my-5">
                <h2 className="mb-4">Explore More Blogs</h2>
                <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 col-gap-2">
                    {
                        allOtherBlogs.map((blog => 
                            <TrendingBlog key={blog.id} blog={blog} />
                        ))
                    }
                </div>
            </div>
        </>
    );
}

export default DedicatedBlog;