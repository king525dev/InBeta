import type Article from '../interfaces/Article';
import formatDate from '../modules/formatDate';
import { Link } from 'react-router-dom';

const ArticleDescription = ({ obj }: { obj: Article}) => {     

     return (
          <Link to={`/article/${obj.id}`}>
               <article>
                    <h3 className="title">{obj.title}</h3>
                    <span className="subtitle">
                         <h4 className="date">{formatDate(obj.date)}</h4>
                         <h4 className="author">📝{obj.author}</h4>
                         <h4 className={`tag ${obj.tag.toLowerCase()}`}>{obj.tag}</h4>
                    </span>
                    <p className="description">{obj.description}</p>
                    <small>More...</small>
               </article>
          </Link>
     )
}

export default ArticleDescription
