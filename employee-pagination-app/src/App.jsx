import React, { useEffect, useState } from 'react';
import EmployeeTable from './components/EmployeeTable';
import Pagination from './components/Pagination';
import './styles/App.css';

const App = () => {
    const [employees, setEmployees] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const employeesPerPage = 10;

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await fetch('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json');
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();
                setEmployees(data);
                setTotalPages(Math.ceil(data.length / employeesPerPage));
            } catch (error) {
                alert('failed to fetch data');
            }
        };

        fetchEmployees();
    }, []);

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const indexOfLastEmployee = currentPage * employeesPerPage;
    const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
    const currentEmployees = employees.slice(indexOfFirstEmployee, indexOfLastEmployee);

    return (
        <div className="App">
            <EmployeeTable employees={currentEmployees} />
            <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onNext={handleNextPage} 
                onPrevious={handlePreviousPage} 
            />
        </div>
    );
};

export default App;