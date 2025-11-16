import Content from "../components/Content";
import Footer from "../components/Footer";
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import database from "../modules/data";
import Spinner from '../components/Spinner';
import type Article from '../interfaces/Article';
import type { DocumentData } from "firebase/firestore";

const errorArticle: Article = {
     id: "1",
     title: "Couldn't Fetch Article",
     date: "2025-11-09", 
     tag: "Essay", 
     author: "king525dev",
     description: "Sad :(",
     keywords: "sad",
     link: "/articles/error.md"
}

const ArticlePage = () => {
     const [value, setValue] = useState<Article | DocumentData | undefined>()
     const { id } = useParams();

     useEffect(() => {
          const fetchData = async () => {
               try {
                    const out = await database.readDoc(id ?? "1");
                    setValue(out);
               } catch (err) {
                    setValue(errorArticle);
                    console.error('Error fetching data:', err);
               }
          }

          fetchData();
     }, [])

     if (value){
          return (
               <>
                    <Content article={value  as Article} />
                    <Footer/>
               </>
          )
     }else{
          return <Spinner />;
     }
}

export default ArticlePage;
