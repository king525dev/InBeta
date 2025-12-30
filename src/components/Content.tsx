import { useEffect, useState } from "react";
import ReactMarkdown from 'react-markdown';
import ContentHeader from './ContentHeader';
import ContentFooter from './ContentFooter';
import type { Components } from 'react-markdown';
import type Article from '../interfaces/Article';
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import "highlight.js/styles/github.css";

const Content = ({ article }: { article: Article }) => {

     const renderHeader: Components = {
          h1: ({ node: _, ...props }) => (
               <>
                    <h1 {...props} />
                    <ContentHeader author={article.author} date={article.date} tag={article.tag} />
               </>
          ),
     }

     const [content, setContent] = useState("");

     useEffect(() => {
          fetch(article.link)
               .then((res) => {
                    if (!res.ok) throw new Error("Failed to load markdown file");
                    return res.text();
               })
               .then(setContent)
               .catch((err) => console.error(err));
     }, []);

     return (
          <main className='content-container'>
               <ReactMarkdown 
                    components={renderHeader}
                    rehypePlugins={[rehypeHighlight]}
                    remarkPlugins={[remarkGfm]}
               >
                    {content}
               </ReactMarkdown>
               <ContentFooter />
          </main>
     )
}

export default Content
