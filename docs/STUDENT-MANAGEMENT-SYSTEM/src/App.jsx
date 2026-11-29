import './App.css';
function App()
{
  return(
    <>
      <main>
      <h1>Student Management System</h1>
      <h2>Welcome,Admin!</h2>
      <h4>Manage Your Student Records Efficiently</h4>
       <section>
        <div className="card1">
          <h4>Total Students</h4>
          <h2>120</h2>
        </div>
        <div className="card2">
          <h4>Active Students</h4>
          <h2>100</h2>
        </div>
        <div className="card3">
          <h4>Departments</h4>
          <h2>5</h2>
        </div>
      </section>
      <section >
        <h4>Recent Students</h4>
        <table>
            <thead>Student Id</thead>
            <thead>Student Name</thead>
            <thead>Department</thead>
            <thead>Email</thead>
            <tbody>
              <tr>101</tr>
            </tbody>
        </table>
      </section>
      </main>
      <aside>
      <nav id="nav1">
         <a href="#dashboard">Dashboard</a>
         <a href="#students">All Students</a>
         <a href="#addstudent">Add Student</a>
         <a href="#settings">Settings</a>
         <a href="#logout">Logout</a>
      </nav>
      </aside>
     
    </>
  );
}
export default App;