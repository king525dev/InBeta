import type Article from '../interfaces/Article';
import formatDate from '../modules/formatDate';

const ArticleDescription = ({ obj }: { obj: Article}) => {
     return (
          <article>
               <h3 className="title">{obj.title}</h3>
               <span className="subtitle">
                    <h4 className="date">{formatDate(obj.date)}</h4>
                    <h4 className="author">📝{obj.title}</h4>
                    <h4 className="tag essay">{obj.tag}</h4>
               </span>
               <p className="description">{obj.description}</p>
               <small>More...</small>
          </article>
     )
}

export default ArticleDescription
