import React from 'react'

const Form = () => {
     return (
          <div className="console-container">
               <form id="editor-form" action="" method="post">
                    <div className="input-group">
                         <input type="text" className="edit" name="title" id="title" placeholder="Enter the title..." />
                    </div>

                    <div className="line-1">
                         <div className="input-group">
                              <label htmlFor="date">Date:</label>
                              <input type="date" name="date" id="date" className="edit" />
                         </div>

                         <div className="input-group">
                              <label htmlFor="tag">Tag:</label>
                              <select className="edit" id="tag" name="tag">
                                   <option value="Essay">Essay</option>
                                   <option value="Tutorial">Tutorial</option>
                                   <option value="Notes">Notes</option>
                              </select>
                         </div>
                    </div>

                    <div className="input-group line">
                         <input type="text" className="edit line" name="author" id="author" placeholder="Authors" />
                    </div>

                    <div className="input-group line">
                         <input className="edit" type="text line" name="description" id="description"
                              placeholder="Short description of your article..." />
                    </div>

                    <div className="input-group line">
                         <input type="text" className="edit" name="link" id="link" placeholder="Type in the link to your article here" />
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
