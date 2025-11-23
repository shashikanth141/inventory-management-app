import React from "react";
import ProductRow from "./ProductRow";

const ProductTable = ({
  products,
  refreshProducts,
  openHistorySidebar,
  onSortChange,
  sortField,
  sortOrder,
}) => {
  const handleHanderClick = (field) => {
    const newOrder =
      field === sortField && sortOrder === "desc" ? "asc" : "desc";
    onSortChange(field, newOrder);
  };
  const renderSortArrow = (field) => {
    if (field !== sortField) return null;
    return sortOrder === "asc" ? "topArr" : "bottomArr";
  };
  return (
    <div className="overflow-x-auto bg-white">
      <table className="bg-gray-200 text-gray-600 uppercase text-xs leading-normal">
        <thead>
          <tr className="bg-gray-200 text-gray-600 uppercase text-xs leading-normal">
            <th
              className="py-3 px-3 text-left cursor-pointer hover:bg-gray-300 transition"
              onClick={() => handleHanderClick("name")}
            >
              Product
            </th>
            <th
              className="py-3 px-3 text-left hidden md:table-cell cursor-pointer hover:bg-gray-300 transition"
              onClick={() => handleHanderClick("category")}
            >
              Category{renderSortArrow("category")}
            </th>
            <th
              className="py-3 px-3 text-left cursor-pointer hover:bg-gray-300 transition"
              onClick={() => handleHeaderClick("stock")}
            >
              Stock{renderSortArrow("stock")}
            </th>
            {/* Status (Sortable, Hidden on very small screens) */}
            <th
              className="py-3 px-3 text-left hidden sm:table-cell cursor-pointer"
              onClick={() => handleHeaderClick("status")}
            >
              Status{renderSortArrow("status")}
            </th>
            <th className="py-3 px-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductRow
                key={product._id}
                product={product}
                refreshProducts={refreshProducts}
                openHistorySidebar={openHistorySidebar}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-6 text-gray-500">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
       
    </div>
  );
};

export default ProductTable;
