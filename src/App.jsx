import './App.css';

function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    if (!username || !password) {
      alert("Username or Password not found!");
    } else {
      console.log("Username:", username);
      console.log("Password:", password);
      alert("Login successful!");
    }
  };

  return (
    <>
      <h1>Form Handling</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Enter username"
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
        />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}



export default App;

