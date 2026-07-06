import formatDate from '../modules/formatDate';

const ContentHeader = ({author, date, tag}:{author:string, date:string, tag?:string}) => {
     return (
          <div className="content-header">
               <span>
                    <span className="author">by {author}</span> - <span className="date">{formatDate(date)}</span>
               </span>
               <span className={`tag ${tag?.toLowerCase()}`}>
                    {tag}
               </span>               
          </div>
     )
}

export default ContentHeader
