import React, { useEffect, useState, useMemo } from 'react';
import EmployeeTable from './components/EmployeeTable';
import Pagination from './components/Pagination';
import './styles/App.css';

const API_URL =
  'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json';
const ROWS_PER_PAGE = 10;

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const totalPages = useMemo(
    () => (employees.length ? Math.ceil(employees.length / ROWS_PER_PAGE) : 0),
    [employees.length]
  );

  useEffect(() => {
    let cancelled = false;

    const fetchEmployees = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        if (cancelled) return;
        if (!Array.isArray(data)) {
          throw new Error('Invalid response');
        }
        setEmployees(data);
      } catch {
        if (!cancelled) {
          alert('failed to fetch data');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchEmployees();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((p) => p + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((p) => p - 1);
    }
  };

  const currentEmployees = useMemo(() => {
    const start = (currentPage - 1) * ROWS_PER_PAGE;
    return employees.slice(start, start + ROWS_PER_PAGE);
  }, [employees, currentPage]);

  return (
    <div className="app">
      <h1 className="app__title">Employee Data</h1>
      {loading ? (
        <p className="app__status">Loading…</p>
      ) : (
        <>
          <EmployeeTable employees={currentEmployees} />
          {totalPages > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onNext={handleNextPage}
              onPrevious={handlePreviousPage}
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
