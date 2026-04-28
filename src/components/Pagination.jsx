import React from 'react';

const Pagination = ({ currentPage, totalPages, onPrevious, onNext }) => {
  return (
    <table className="pagination-table">
      <tbody>
        <tr>
          <td className="pagination-table__cell">
            <button type="button" className="pagination-table__btn" onClick={onPrevious}>
              Previous
            </button>
          </td>
          <td className="pagination-table__cell pagination-table__cell--info">
            Page {currentPage} of {totalPages}
          </td>
          <td className="pagination-table__cell">
            <button type="button" className="pagination-table__btn" onClick={onNext}>
              Next
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default Pagination;
