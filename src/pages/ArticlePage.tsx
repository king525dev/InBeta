import Content from "../components/Content";
import Footer from "../components/Footer";
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import database from "../modules/data";
import Spinner from '../components/Spinner';

const Article = () => {
     const [value, setValue] = useState(null)
     const { id } = useParams();

     useEffect(() => {
          const fetchData = async () => {
               try {
                    const out = await database.readDoc(id ?? "1");
                    setValue(out);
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
