import { Link, useNavigate } from 'react-router-dom'

function NavBar() {
    const navigate = useNavigate()
    const isLoggedIn = !!localStorage.getItem('accessToken')


    function handleLogout() {
        localStorage.removeItem('accessToken')
        navigate('/login')
    }

    return (
        <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Aurora CS Course Scheduler
                </Link>
                <div className="navbar-nav">
                    <Link className="nav-link" to="/">
                        Home
                    </Link>
                    <Link className="nav-link" to="/about">
                        About
                    </Link>
                    {isLoggedIn ? (
                        <Link className="nav-link" to="/login" onClick={handleLogout}>
                            Logout
                        </Link>
                    ): (
                        <Link className="nav-link" to="/login">
                            Login
                        </Link>
                    )}
                    <Link className="nav-link" to="/register">
                        Register
                    </Link>
                </div>
            </div>
        </nav>)
}
export default NavBar