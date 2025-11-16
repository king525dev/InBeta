import formatDate from '../modules/formatDate';

const ContentHeader = ({author, date}:{author:string, date:string}) => {
     return (
          <div className="content-header">
               <span>
                    <span className="author">by {author}</span> - <span className="date">{formatDate(date)}</span>
               </span>
               <span className="tag notes">
                    Note
               </span>               
          </div>
     )
}

export default ContentHeader
