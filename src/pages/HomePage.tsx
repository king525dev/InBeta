import NavBar from '../components/NavBar.tsx';
import ArticleList from "../components/ArticleList.tsx";
import Footer from '../components/Footer.tsx';

const HomePage = () => {
     return (
          <>
               <NavBar />
               <main>
                    <ArticleList />
               </main>
               <Footer />
          </>
     )
}

export default HomePage;
