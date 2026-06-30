import { useState, useEffect } from "react";
import axios from "axios";

function App() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                setUsers(response.data);
            });
    }, []);

    return (
        <div>
            <h1>User List</h1>

            {users.map((user) => (
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default App;