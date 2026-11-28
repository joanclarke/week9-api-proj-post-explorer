// Week 9 Part A - Complete API Project

const loadPostBtn = document.querySelector('#load-post-btn');
const userInput = document.querySelector('#user-input');
const result = document.querySelector('#result');
const loadButton = document.querySelector('#load-button');
const ul = document.querySelector('#ul');
// const userId = document.querySelector('#user-input');
// const userId = Number(userInput.value);

async function getPosts(userId) {
  // result.textContent = 'Loading posts...';
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  if (!response.ok) {
    throw new Error(`Response failed: ${response.status}`);
  }

  const posts = await response.json();
  const postCollection = posts.filter((post) => {
    return post.userId === userId;
  });

  const matchingPosts = postCollection.map((item) => {
    return {
      id: item.id,
      userId: item.userId,
      title: item.title,
      body: item.body,
    };
  });
  // console.log(userId);
  // console.log(matchingPosts);
  return matchingPosts;
}

// Caller function :

async function showPosts() {
  try {
    const userId = Number(userInput.value);
    const matchingPosts = await getPosts(userId);
    const heading = document.createElement('h2');
    heading.textContent = 'Requested Post Results';
    result.appendChild(heading);

    const postsItems = matchingPosts.map((post) => {
      return { id: post.id, title: post.title, body: post.body };
    });
    postsItems.map((item) => {
      const li = document.createElement('li');
      li.classList.add('list-item');
      const postTitle = document.createElement('h3');
      postTitle.textContent = item.title;

      const postBody = document.createElement('p');
      postBody.textContent = item.body;

      li.appendChild(postTitle);
      li.appendChild(postBody);
      ul.appendChild(li);
      return ul;
    });
  } catch (error) {
    console.log(error.message);
  }
}

loadPostBtn.addEventListener('click', showPosts);

// getPosts(userId);
// showPosts(5);
