import React, { useState, useEffect } from "react";
import axios from "axios";

import ProductTable from "./components/{roductTable";
import PaginationControls from "./components/PaginationControls";
import ImportExportControls from "./components/ImportExportControls";
import HistorySidebar from "./components/HistorySidebar";
import AddProductModal from "./components/AddProductModal";

const API_BASE = "http://localhost:5000/api";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState({});
  const [quaryParams, setQueryParams] = useState({
    page: 1,
    limit: 10,
    sort: "createdAt",
    order: "desc",
    search: "",
  });
  const [historyProductId, setHistoryProductId] = useState(null);
  const [historyProductName, setHistoryProductName] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchProducts = async (params = quaryParams) => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/products`, { params });
      setProducts(response.data.products);
      setPagination(response.data.pagination);
      setQueryParams((prev) => ({
        ...prev,
        page: response.data.pagination.currentPage,
        limit: response.data.pagination.limits,
      }));
    } catch (error) {
      console.error("Failed to fetch product: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handlerSearch = (e) => {
    setSearchTerm = e.target.value;
  };

  const applySearch = () => {
    setQueryParams((prev) => ({
      ...prev,
      page: 1,
      search: searchTerm,
    }));
  };

  const handlePageChange = (field, order) => {
    setQueryParams((prev) => ({ ...prev, sort: field, order: order, page: 1 }));
  };

  const openHistorySidebar = (productId, productName) => {
    setHistoryProductId(productId);
    setHistoryProductName(productName);
  };

  const closeHistorySidebar = () => {
    setHistoryProductId(null);
    setHistoryProductName("");
  };

  useEffect(() => {
    fetchProducts(quaryParams);
  }, [quaryParams]);

  return (
    <div className="main-container min-h-screen bg-gray-100 p-4 md:p-8 relative">
      <header className="mb-6">
        <h1 className="text-3x1 font=extrabold text-gray-800">
          Inventory Dashboard
        </h1>
      </header>

      <div className="bg-white p-4 shadow rounded-lg mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y04 md:space-y-0">
          <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-3 w-full md:w-2/3">
            <div className="flex flex-1">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applySearch();
                }}
                className="border border-gray-300 p-2 rounded-l-md w-full focus:ring-indigo-500"
              />
              <button
                onClick={applySearch}
                className="bg-indigo-600 text-white px-4 py-2 rounded-r-md hover:bg-indigo-700 transition"
              >
                Search
              </button>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-md shadow hover:bg-green-70 transition"
            >
              + Add New Product
            </button>
          </div>
          <ImportExportControls refreshProducts={() => fetchProducts()} />
        </div>
      </div>
      <div className="bg-white shadow-md rounded-lg">
        {loading ? (
          <p className="p-4 text-center">Loading products...</p>
        ) : (
          <>
            <ProductTable
              products={products}
              refreshProducts={() => fetchProducts(quaryParams)}
              openHistorySidebar={openHistorySidebar}
              onSortChange={handleSortChange}
              sortField={queryParams.sort}
              sortOrder={queryParams.order}
            />

            <PaginationControls
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
      <HistorySidebar
        productId={historyProductId}
        closeSidebar={closeHistorySidebar}
        productName={historyProductName}
      />
      <AddProductModal
        isVisible={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        refreshProducts={() => fetchProducts()}
      />

      {historyProductId && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={closeHistorySidebar}
        ></div>
      )}
    </div>
  );
};

export default App;
