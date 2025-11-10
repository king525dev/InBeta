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

export default Article;