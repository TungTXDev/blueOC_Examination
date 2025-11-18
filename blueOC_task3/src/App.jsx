import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PostsList from './components/PostsList';
import PostDetails from './components/PostDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<PostsList />} />
          <Route path="/post/:id/comments" element={<PostDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
