import React from 'react';

const EmployeeTable = ({ employees }) => {
  return (
    <div className="employee-table-wrap">
      <div className="employee-table__head" role="row">
        <span className="employee-table__head-cell" role="columnheader">
          ID
        </span>
        <span className="employee-table__head-cell" role="columnheader">
          Name
        </span>
        <span className="employee-table__head-cell" role="columnheader">
          Email
        </span>
        <span className="employee-table__head-cell" role="columnheader">
          Role
        </span>
      </div>
      <table className="employee-table" role="table">
        <caption className="employee-table__caption">
          Employee list
        </caption>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
