import { useNavigate, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Nav({
    searchText,
    setSearchText,
    selectedColumn,
    setSelectedColumn,onRefresh
}) {
    const navigate = useNavigate();
    const location = useLocation();
    const handleLogout = () => {
        localStorage.removeItem("token");  
        navigate("/login"); 
    };
    return (
        <>
            <nav className="navbar navbar-light bg-light px-3 shadow-sm">

                {/* Logo */}
                <span className="navbar-brand fw-bold">
                    GEMology
                </span>

                {/* Controls */}
                <div className="d-flex align-items-center gap-2">

                    {/* Dropdown */}
                    <select
                        className="form-select form-select-sm"
                        style={{ width: "140px" }}
                        value={selectedColumn}
                        onChange={(e) => setSelectedColumn(e.target.value)}
                    >
                        <option value="all">All Columns</option>
                        <option value="bid_number">Bid Number</option>
                        <option value="department_name">Department</option>
                        <option value="categories">Categories</option>
                        <option value="official_name">Official Name</option>
                    </select>

                    {/* Search */}
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search bids..."
                        style={{ width: "200px" }}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                    <button className="btn btn-primary btn-sm">
                        <i className="bi bi-search"></i>
                    </button>
                    <button className="btn btn-outline-secondary btn-sm">
                        <i className="bi bi-funnel"></i>
                    </button>

                    <button className="btn btn-outline-secondary btn-sm" onClick={onRefresh}>
                        <i className="bi bi-arrow-clockwise"></i>
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right"></i>
                    </button>
                    <button className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-person me-1"></i>
                        Profile
                    </button>
                </div>
            </nav>

            {/* Tabs */}
            <div className="border-bottom px-3 pt-2 bg-white">
                <ul className="nav nav-tabs border-0">

                    <li className="nav-item">
                        <button
                            className={`nav-link ${location.pathname === "/bids" ? "active" : "text-muted"
                                }`}
                            onClick={() => navigate("/bids")}
                        >
                            Bids Table
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className={`nav-link ${location.pathname === "/hierarchy" ? "active" : "text-muted"
                                }`}
                            onClick={() => navigate("/hierarchy")}
                        >
                            Hierarchy
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className={`nav-link ${location.pathname === "/analytics" ? "active" : "text-muted"
                                }`}
                            onClick={() => navigate("/analytics")}
                        >
                            Analytics
                        </button>
                    </li>

                </ul>
            </div>
        </>
    );
}