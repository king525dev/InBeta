import database from "../modules/data";
import { useState, useEffect } from 'react'
import Spinner from './Spinner';
import ArticleDescription from "./ArticleDescription";
import type Article from '../interfaces/Article';

const ArticleList = () => {
     const [data, setData] = useState<any[]>([])

     useEffect(() => {
          const fetchData = async () => {
               try {
                    const out: any[] = await database.readData()
                    setData(out)
               } catch (err) {
                    console.error('Error fetching data:', err);
               }
          }

          fetchData();
     }, [])

     if (!data) {
          return <Spinner />;
     }

     return (
          <>
               {
                    data.map((article:Article) => {
                              return (
                                   <ArticleDescription key={article.id} obj={article} />
                              )
                         })
               }
          </>
     )
}

export default ArticleList;

