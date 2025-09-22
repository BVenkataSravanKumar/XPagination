import './App.css';
import React, { useEffect, useState } from "react";


function App() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(()=>{
    fetch("https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json")
    .then((respone)=>respone.json())
    .then(data=>{
      setMembers(data);
      setLoading(false);
    })
    .catch((error)=>{
      alert("failed to fetch data")
      setLoading(false);
    });
  },[]);
    if (loading) return <p>Loading...</p>;

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = members.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(members.length / rowsPerPage);

  return (
    <div className="App">
      <h1>Employee Data Table</h1>
          <table border="1">
            <thead>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>ROLE</th>
              </tr>
            </thead>
            <tbody>
              {currentRows.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.role}</td>
              </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <button disabled = {currentPage===1} onClick={()=>setCurrentPage(currentPage-1)}>
              Previous
            </button>

              <button className="page-number">{currentPage}</button>

            <button disabled={currentPage===totalPages}onClick={()=>setCurrentPage(currentPage+1)}>
              Next
            </button>

          </div>
    </div>
  );
}

export default App;
