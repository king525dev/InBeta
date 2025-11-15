import { Link } from 'react-router-dom'

const NotFoundPage = () => {
     return (
          <Link
               to={`/`}
          >
               <div className="container-notFound">
                    <div>
                         <h1 className="big-notFound">404</h1>
                         <p className="sub-notFound">Page not found</p>
                         <p className="hint-notFound">Click anywhere to return home</p>
                    </div>
               </div>
          </Link>
     )
}

export default NotFoundPage
