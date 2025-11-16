import { useState } from 'react';
import database from '../modules/data.ts';
import { generateID } from '../modules/generateID.ts';

const Form = () => {

     const [values, setValues] = useState({
          title: `Article`,
          date: "",
          tag: "Essay",
          author: "king525dev",
          description: "",
          keywords: "",
          link: ""
     })

     const set = (name: string) => {
          return ({ target: { value } }: { target: { value: any } }) => {
               setValues(oldValues => ({ ...oldValues, [name]: value }));
          }
     };

     const upload = async (e: any) => {
          e.preventDefault();

          try {
               const newArticleId = await generateID();

               const dataToSave = {
                    ...values,
                    id: newArticleId.toString(),
                    createdAt: database.serverTimestamp(),
               };

               await database.uploadData(dataToSave)

               setValues(oldValues => ({
                    ...oldValues,
                    id: null,
                    title: `Article ${newArticleId + 1}`,
                    description: "",
                    keywords: "",
                    link: ""
               }));

          } catch (err) {
               console.error("Error submitting new article:", err);
          }
     }

     return (
          <div className="console-container">
               <form id="editor-form" action="" method="post" onSubmit={upload}>
                    <div className="input-group">
                         <input type="text" className="edit" name="title" id="title" placeholder="Enter the title..." value={values.title} onChange={set('title')} />
                    </div>

                    <div className="line-1">
                         <div className="input-group">
                              <label htmlFor="date">Date:</label>
                              <input type="date" name="date" id="date" className="edit" value={values.date} onChange={set('date')} />
                         </div>

                         <div className="input-group">
                              <label htmlFor="tag">Tag:</label>
                              <select className="edit" id="tag" name="tag" value={values.tag} onChange={set('tag')}>
                                   <option value="Essay">Essay</option>
                                   <option value="Tutorial">Tutorial</option>
                                   <option value="Notes">Notes</option>
                              </select>
                         </div>
                    </div>

                    <div className="input-group line">
                         <input type="text" className="edit line" name="author" id="author" placeholder="Authors" value={values.author} onChange={set('author')} />
                    </div>

                    <div className="input-group line">
                         <input className="edit" type="text line" name="description" id="description"
                              placeholder="Short description of your article..." value={values.description} onChange={set('description')} />
                    </div>

                    <div className="input-group line">
                         <input type="text" className="edit" name="keywords" id="keywords" placeholder="Enter keywords" value={values.keywords} onChange={set('keywords')} />
                    </div>

                    <div className="input-group line">
                         <input type="text" className="edit" name="link" id="link" placeholder="Type in the link to your article here" value={values.link} onChange={set('link')} />
                    </div>

                    <div className="action-buttons">
                         <button type="button" id="open-md-editor" >Open Markdown Editor</button>
                         <button type="submit">Save Article</button>
                    </div>
               </form>
          </div>
     )
}

export default Form
