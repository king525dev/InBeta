import { Link } from 'react-router-dom';

const ContentFooter = () => {
     return (
          <div className="content-footer">
               <Link to="/">
                    <span className="button">
                         <span className="icon">&#8656;</span> Go Back
                    </span>
               </Link>
               <a href="#main">
                    <span className="button">
                    <span className="icon">&#8657;</span> Back to the top
               </span>
               </a>
          </div>
     )
}

export default ContentFooter
