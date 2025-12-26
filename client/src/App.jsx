import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'; // Import the container
import 'react-toastify/dist/ReactToastify.css'; // Import the required CSS
import Login from './pages/Login';
import Register from './pages/Register';
import Recipes from './pages/Recipes';
import AddRecipe from './pages/AddRecipe';
import Blogs from './pages/Blogs';
import AddBlog from './pages/AddBlog';
import PostComment from './pages/PostComment';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      {/* This Container must be here for toasts to work. 
        'theme="colored"' makes them look very professional.
      */}
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        theme="colored" 
      />

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        <Navbar />
        
        <main style={{ flex: '1', paddingTop: '120px', paddingBottom: '100px' }}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/add-recipe" element={<AddRecipe />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/add-blog" element={<AddBlog />} />
            <Route path="/comment/:id" element={<PostComment />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;