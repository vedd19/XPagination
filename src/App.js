
import { useEffect, useState } from 'react';
import './App.css';



function App() {

  const [data, setData] = useState([]);
  // const [filteredArr, setFilteredArr] = useState([])
  const [page, setPage] = useState(1);

  const itemsPerPage = 10
  const startIdx = (page - 1) * itemsPerPage;
  const endIdx = (startIdx + itemsPerPage) > data.length ? data.length : startIdx + itemsPerPage;
  const filteredArr = data.slice(startIdx, endIdx);



  useEffect(() => {

    const getData = async () => {
      try {
        const response = await fetch('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json');
        const data = await response.json()
        console.log(data, "data")
        setData(data)


      }
      catch (err) {
        alert('failed to fe‘failed to fetch data');
        console.log("failed to load data", err)
      }
    }

    getData()

  }, [])

  const handleNext = () => {
    setPage(prev => prev + 1)
  }

  const handlePrevious = () => {
    setPage(prev => prev + -1)
  }



  return (
    <div className="App">
      <table className='pagination-data-table'>
        <tbody>
          <tr className='table-heading'>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>


          {filteredArr.map((person) => {
            return (<tr>
              <td>{person.id}</td>
              <td>{person.name}</td>
              <td>{person.email}</td>
              <td>{person.role}</td>
            </tr>)
          })}

        </tbody>

      </table>

      <div className='buttons'>

        {<button disabled={page === 1} onClick={handlePrevious}>Previous</button>}
        <div className='page-number'>{page}</div>
        <button disabled={page * itemsPerPage >= data.length} onClick={handleNext}>Next</button>
      </div>

    </div>
  );
}

export default App;
