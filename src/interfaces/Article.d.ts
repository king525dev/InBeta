import type { FieldValue } from "firebase/firestore";

interface Article {
     id: string,
     title: string,
     date: string, 
     tag: string, 
     author: string,
     description: string,
     keywords: string,
     link: string,
     createdAt?: FieldValue
}

export default Article;