
const feed = document.getElementById("feed");

async function loadPosts() {
  const response = await fetch("http://localhost:5000/api/posts");
  const posts = await response.json();

  feed.innerHTML = "";

  posts.forEach(post => {
    feed.innerHTML += `
      <div class="post">
        <h3>Black Bulls User</h3>
        <p>${post.content}</p>
        <button onclick="likePost('${post._id}')">
          ❤️ ${post.likes.length}
        </button>
      </div>
    `;
  });
}

async function createPost() {
  const content = document.getElementById("postInput").value;

  await fetch("http://localhost:5000/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      content
    })
  });

  document.getElementById("postInput").value = "";

  loadPosts();
}

async function likePost(id) {
  await fetch(`http://localhost:5000/api/posts/${id}/like`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: "123456"
    })
  });

  loadPosts();
}

loadPosts();
