import react, { useState, useEffect, use } from 'react';

function App() {
  const [post , setPost] = useState(null);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(post => setPost(post.slice(0,6)));
  });
    return (
      <div style={{padding: '20px'}}>
        <h2>Posts</h2>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '20px'}}>
          {post && post.map((post) => (
            <div key={post.id} style={{border: '1px solid #ccc', padding: '10px', width: '300px'}}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
}

export default App; 