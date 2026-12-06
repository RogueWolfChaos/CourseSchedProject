import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NavBar from './components/NavBar';
import RequireAuth from './components/RequireAuth'

function App() {
    return (
        <>
            <NavBar />

            <Routes>
                <Route path="/" element={
                    <RequireAuth>
                        <HomePage />
                    </RequireAuth>
                } />
                <Route path="/login"    element={<LoginPage    />} />
                <Route path="/register" element={<RegisterPage />} />

            </Routes>
        </>
    );
}

export default App;
