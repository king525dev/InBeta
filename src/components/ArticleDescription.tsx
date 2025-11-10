interface Article {
     id: string,
     title: string,
     date: string, 
     tag: string, 
     author: string,
     description: string,
     keywords: Array<Text>,
     link: string
}

const ArticleDescription = (obj:Article) => {
     return (
          <article>
               <h3 className="title">How to be like QWERTY</h3>
               <span className="subtitle">
                    <h4 className="date">24 October 2025</h4>
                    <h4 className="author">📝king525dev</h4>
                    <h4 className="tag essay">Essay</h4>
               </span>
               <p className="description">Lorem Ipsum is a weird word. Why do we use it in English? its literaly Latin. Btw I don't know what else to write, so I'm just gonna keep typing till I run out of Ideas.</p>
               <small>More...</small>
          </article>
     )
}

export default ArticleDescription
