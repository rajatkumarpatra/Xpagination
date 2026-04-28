# Employee Pagination App

This project is a simple React application that implements pagination for employee data fetched from a remote API. The application displays employee information in a table format and allows users to navigate through pages of data.

## Features

- Fetches employee data from a public API.
- Displays employee data in a table with pagination.
- Allows navigation between pages using Previous and Next buttons.
- Handles API errors gracefully with user alerts.

## Project Structure

```
employee-pagination-app
├── src
│   ├── App.jsx                # Main component managing state and rendering
│   ├── components
│   │   ├── EmployeeTable.jsx   # Component for displaying employee data in a table
│   │   └── Pagination.jsx       # Component for pagination controls
│   ├── styles
│   │   └── App.css             # CSS styles for the application
│   ├── index.jsx               # Entry point of the React application
│   └── index.css               # Global CSS styles
├── public
│   └── index.html              # Main HTML file for the application
├── package.json                # npm configuration file
└── README.md                   # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd employee-pagination-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the application:
   ```
   npm start
   ```

## Usage

- Upon loading, the application fetches employee data and displays the first 10 entries in a table.
- Use the Previous and Next buttons to navigate through the pages of employee data.
- The Previous button is disabled on the first page, and the Next button is disabled on the last page.

## Error Handling

In case of a failure to fetch data from the API, an alert message will be displayed: "failed to fetch data".

## License

This project is open-source and available under the MIT License.