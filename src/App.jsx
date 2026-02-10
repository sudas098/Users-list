import UserList from './Components/UserList';
import './App.css';  

function App() {
  return (
    <div className="app">
      <header>
        <h1>API-Driven Users List</h1>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;