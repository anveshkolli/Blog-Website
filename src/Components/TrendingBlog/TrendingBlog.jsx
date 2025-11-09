import './TrendingBlog.css'
import React from 'react'
import{Link} from 'react-router-dom';

function TrendingBlog({ blog }) {
    let image = '';
    switch (blog.category) {
        case "Travelling":
            image = 'Travelling.jpg'
            break;
        case "Cooking":
            image = 'cooking.jpg'
            break;
        case "Programming":
            image = 'programming.jpg'
            break;
        case "Workouts":
            image = 'workout.jpg'
            break;
        case "Health":
            image = 'Health.jpg'
            break;
        default:
            image= 'Banner.jpg'
            break
    }
    console.log("Line 14:,", blog.category, "->", image);
    return (
        <Link to={`/Blog/${blog.id}`} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ width: '18rem' }}>
                <img src={`/Media/${image}`} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{blog.title}</h5>
                    <p className="card-text text-muted">{blog.category}</p>
                    <p className="card-text">{blog.previewDescription}</p>

                </div>
            </div>
        </Link>
    )
}

export default TrendingBlog