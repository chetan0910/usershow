import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const users = await fetch("https://jsonplaceholder.typicode.com/users");
      const posts = await fetch("https://jsonplaceholder.typicode.com/posts");

      const usersData = await users.json();
      //console.log(usersData);
      const postsData = await posts.json();
      //console.log(postsData);

      //i think this is how you are hintin g me to use the MAP for replacing userId with userName
      const usersMap = new Map();
      usersData.forEach((user) => {
        usersMap.set(user.id, user.username);
      });
      //here i am replacing userId with userName in posts
      const updatedPosts = postsData.map((post) => ({
        ...post,
        username: usersMap.get(post.userId),
      }));
      setUsers(usersData);
      setPosts(updatedPosts);
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Users with Their Posts</h2>

      {users.map((user) => (
        <div
          key={user.id}
          style={{ marginBottom: 20, border: "1px solid #ddd", padding: 10 }}
        >
          <h3>
            {user.name} (@{user.username})
          </h3>
          <p>Email: {user.email}</p>

          <h4>Posts:</h4>
          {posts
            .filter((p) => p.userId === user.id)
            .map((p) => (
              <div key={p.id} style={{ marginLeft: 20, marginBottom: 10 }}>
                <strong>{p.title}</strong>
                <p>{p.body}</p>
                <small>Posted by: {p.userName}</small>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default App;
