import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./AllBids.css";

export default function AllBids({ searchText, selectedColumn,refreshKey }) {
    const [bids, setBids] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedBid, setSelectedBid] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // ✅ Fetch + sort
    const fetchBids=()=>{
        setLoading(true)
        fetch("http://localhost:8787/api/AllBids")
            .then(res => res.json())
            .then(data => {
                const sorted = data.sort((a, b) =>
                    new Date(b.final_start) - new Date(a.final_start)
                );
                setBids(sorted);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }
    useEffect(() => {
        fetchBids()
    }, [refreshKey]);

    // ✅ Disable scroll when modal open
    useEffect(() => {
        document.body.style.overflow = showModal ? "hidden" : "auto";
    }, [showModal]);

    // ✅ 🔥 FILTER LOGIC (MAIN PART)
    const filteredBids = bids.filter((bid) => {
        if (!searchText) return true;

        const value = searchText.toLowerCase();

        if (selectedColumn === "all") {
            return (
                bid.bid_number?.toLowerCase().includes(value) ||
                bid.department_name?.toLowerCase().includes(value) ||
                bid.categories?.toLowerCase().includes(value) ||
                bid.official_name?.toLowerCase().includes(value)
            );
        }

        return bid[selectedColumn]?.toLowerCase().includes(value);
    });

    return (
        <div className="container mt-4">
            <h3 className="mb-3">All Bids</h3>

            <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-light">
                        <tr>
                            <th>Bid #</th>
                            <th>Bid Number</th>
                            <th>Official Name</th>
                            <th>Department</th>
                            <th>Categories</th>
                            <th>Status</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th className="text-center">Actions</th>
                            <th className="text-center">Add</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="10" className="text-center">Loading...</td>
                            </tr>
                        ) : filteredBids.length === 0 ? (
                            <tr>
                                <td colSpan="10" className="text-center">No Bids Found</td>
                            </tr>
                        ) : (
                            filteredBids.map((bid, index) => (
                                <tr key={index}>
                                    <td>{bid.b_id}</td>
                                    <td>{bid.bid_number}</td>
                                    <td>{bid.official_name || "N/A"}</td>
                                    <td>{bid.department_name}</td>
                                    <td>{bid.categories}</td>
                                    <td>{bid.status}</td>
                                    <td>{new Date(bid.final_start).toLocaleDateString()}</td>
                                    <td>{new Date(bid.final_end).toLocaleDateString()}</td>

                                    {/* 👁️ View */}
                                    <td className="text-center">
                                        <button
                                            className="btn btn-outline-primary btn-sm"
                                            onClick={() => {
                                                setSelectedBid(bid);
                                                setShowModal(true);
                                            }}
                                        >
                                            <i className="bi bi-eye"></i>
                                        </button>
                                    </td>

                                    {/* ➕ Add */}
                                    <td className="text-center">
                                        <button className="btn btn-success btn-sm">
                                            Add
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>

            {/* ✅ MODAL */}
            {showModal && selectedBid && (
                <>
                    {/* Overlay */}
                    <div
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(0,0,0,0.5)",
                            zIndex: 1040
                        }}
                        onClick={() => setShowModal(false)}
                    ></div>

                    {/* Modal */}
                    <div className="modal d-block" style={{ zIndex: 1050 }}>
                        <div className="modal-dialog modal-lg modal-dialog-centered">
                            <div className="modal-content">

                                <div className="modal-header bg-primary text-white">
                                    <h5 className="modal-title">
                                        <i className="bi bi-info-circle me-2"></i>
                                        Bid Details
                                    </h5>
                                    <button
                                        className="btn-close btn-close-white"
                                        onClick={() => setShowModal(false)}
                                    ></button>
                                </div>

                                <div className="modal-body">
                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">BID NUMBER</small>
                                                <h6>{selectedBid.bid_number}</h6>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">OFFICIAL NAME</small>
                                                <h6>{selectedBid.official_name}</h6>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">DEPARTMENT</small>
                                                <h6>{selectedBid.department_name}</h6>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">CATEGORIES</small>
                                                <h6>{selectedBid.categories}</h6>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">START DATE</small>
                                                <h6>{new Date(selectedBid.final_start).toLocaleDateString()}</h6>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">END DATE</small>
                                                <h6>{new Date(selectedBid.final_end).toLocaleDateString()}</h6>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="p-3 border rounded">
                                                <small className="text-muted">BID ID</small>
                                                <h6>{selectedBid.b_id}</h6>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <div className="modal-footer">
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}
                                    >
                                        Close
                                    </button>

                                    <button className="btn btn-info text-white">
                                        Corrigendum
                                    </button>

                                    <button className="btn btn-primary">
                                        Documents
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}