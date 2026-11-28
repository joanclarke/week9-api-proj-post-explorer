// Week 9 Part A - Complete API Project

const loadPostBtn = document.querySelector('#load-post-btn');
const userInput = document.querySelector('#user-input');
const heading = document.querySelector('#heading');
const loadButton = document.querySelector('#load-button');
const ul = document.querySelector('#ul');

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

async function showPosts() {
  try {
    const userId = Number(userInput.value);
    const matchingPosts = await getPosts(userId);
    userInput.value = '';
    heading.textContent = 'Requested Post Results';
    // Map through posts and return only Title and body
    const postsItems = matchingPosts.map((post) => {
      return { id: post.id, title: post.title, body: post.body };
    });

    // Map through each post object, create list and append both title and paragraph (body) to it.
    // Append list to ul and return to html for display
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
