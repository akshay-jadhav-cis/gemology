import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Nav from "./Nav";
import AllBids from "./AllBids";
import Hierarchy from "./Hierarchy";
import Analytics from "./Analytics";
import Login from "./Login";
import Signup from "./Signup";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
    const [searchText, setSearchText] = useState("");
    const [selectedColumn, setSelectedColumn] = useState("all");
    const [refreshKey, setRefreshKey] = useState(0);

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <BrowserRouter>

            <Nav
                searchText={searchText}
                setSearchText={setSearchText}
                selectedColumn={selectedColumn}
                setSelectedColumn={setSelectedColumn}
                onRefresh={handleRefresh}
            />

            <Routes>
                <Route path="/" element={<Navigate to="/bids" />} />

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                <Route
                    path="/bids"
                    element={
                        <ProtectedRoute>
                        <AllBids
                            searchText={searchText}
                            selectedColumn={selectedColumn}
                        />
                        </ProtectedRoute>
                    }
                />

                <Route path="/hierarchy" element={<Hierarchy />} />
                <Route path="/analytics" element={<Analytics />} />
            </Routes>
        </BrowserRouter>
    );
}