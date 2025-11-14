import { 
  Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider 
} from 'react-router-dom';
import HomePage from "./views/HomePage.tsx";
import EditPage from "./views/EditPage.tsx";
import ArticlePage from "./views/ArticlePage.tsx";
import "./styles/Home.css";
import "./styles/Edit.css";
import "./styles/Article.css"

function App() {

  return (
    <ErrorBoundary  FallbackComponent={ErrorPage}>
      <RouterProvider router={router}/>
    </ErrorBoundary>
  )
}

export default App
