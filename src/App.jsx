import { Routes, Route } from "react-router-dom";

import './App.css';

import MainLayout from './layouts/MainLayout'

// import Home from "./pages/Home";
// import Blog from "./pages/Blog";
// import Skills from "./pages/Skills";
// import Project from "./pages/Project";
// import Resume from "./pages/Resume";
// import Testimonials from "./pages/Testimonials";

import Home from './pages/Home';
import Blog from './pages/Blog';
import Skills from './pages/Skill';
import Project from "./pages/Project";
import Resume from "./pages/Resume";
import Testimonial from "./pages/Testimonial";
import Contact from "./pages/Contact";

import Login from './pages/Login';
import Registration from './pages/Registration';

import PublicRoute from "./routes/PublicRoute";
import PrivateRoute from "./routes/PrivateRoute";


function App() {

  return (

    <Routes>

      {/* Dashboard Layout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >

        <Route index element={<Home />} />

        <Route path="blog" element={<Blog />} />

        <Route path="skills" element={<Skills />} />

        <Route path="project" element={<Project />} />

        <Route path="resume" element={<Resume />} />

        <Route path="testimonials" element={<Testimonial />} />

        <Route path="contact" element={<Contact />} />

      </Route>

      {/* Public Routes */}

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Registration />
          </PublicRoute>
        }
      />

    </Routes>

  )
}

export default App;
