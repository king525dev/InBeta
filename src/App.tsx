import { 
  Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider 
} from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import HomePage from "./pages/HomePage.tsx";
import EditPage from "./pages/EditPage.tsx";
import ArticlePage from "./pages/ArticlePage.tsx";
import NotFoundPage from './pages/NotFoundPage.tsx'
import "./styles/Home.css";
import "./styles/Edit.css";
import "./styles/Article.css";
import "./styles/404.css";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route index element={<HomePage />} />
      <Route path='/article/:id' element={<ArticlePage />} />
      <Route path='/edit' element={<EditPage />} />
      <Route path='*' element={<NotFoundPage />} />
    </>
  )
);

function App() {

  return (
    <ErrorBoundary  FallbackComponent={NotFoundPage}>
      <RouterProvider router={router}/>
    </ErrorBoundary>
  )
}

export default App
