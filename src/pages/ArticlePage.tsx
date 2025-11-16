import Content from "../components/Content";
import Footer from "../components/Footer";
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import database from "../modules/data";
import Spinner from '../components/Spinner';
import type { DocumentData } from 'firebase/firestore';

const errorArticle = {
     id: "1",
     title: "Couldn't Fetch Article",
     date: "2025-11-09", 
     tag: "Essay", 
     author: "king525dev",
     description: "Sad :(",
     keywords: "sad",
     link: "/articles/error.md"
}

const Article = () => {
     const [value, setValue] = useState()
     const { id } = useParams();

     useEffect(() => {
          const fetchData = async () => {
               try {
                    const out = await database.readDoc(id ?? "1");
                    if (out) {
                         setValue(out);
                    }else{
                         setValue(errorArticle);
                    }
                    
               } catch (err) {
                    console.error('Error fetching data:', err);
               }
          }

          fetchData();
     }, [])

     if (value){
          return (
               <>
                    <Content article={value} />
                    <Footer />
               </>
          )
     }else{
          return <Spinner />;
     }
}

export default Article
