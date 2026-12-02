// Week 9 Part A - Complete API Project

// Required behavior:
// 1. Provide a number input and a button labelled Load posts.
// 2. For an empty input, display “Enter a user ID” without making a request.
// 3. While fetching, display “Loading posts...”.
// 4. Fetch the posts and select those whose userId matches the entered number.
// 5. Display each matching post’s title and body on the page.
// 6. If there are no matches, display “No posts found”.
// 7. If the request fails, display a readable error on the page.
// 8. Each search must replace the previous results and messages.
// Keep obtaining and filtering the data in a separate function from the code that displays it. Keep the styling simple

const loadPostBtn = document.querySelector('#load-post-btn');
const userInput = document.querySelector('#user-input');
const error = document.querySelector('#error');
const resultsContainer = document.querySelector('#results-container');
const postResults = document.querySelector('#post-results');
// const loadButton = document.querySelector('#load-button');

async function getPosts(userId) {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  // const response = await fetch('httolder.typicode.com/posts');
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
  return matchingPosts;
}

async function showPosts(event) {
  event.preventDefault();
  const inputString = userInput.value.trim();
  const responseMessage = document.createElement('p');
  responseMessage.textContent = '';
  responseMessage.classList.add('response-message');
  // let isLoading = true;

  if (inputString === '') {
    error.innerHTML = '';
    resultsContainer.innerHTML = '';
    error.appendChild(responseMessage);
    responseMessage.textContent = 'Enter a user ID';
    // responseMessage.dataset.status = 'error';

    // resultsContainer.textContent = 'Enter a user ID';
    return resultsContainer;
  }
  // resultsContainer.innerHTML = '';

  const userId = Number(inputString);
  userInput.value = '';
  if (isNaN(userId)) {
    error.innerHTML = '';
    resultsContainer.innerHTML = '';
    error.appendChild(responseMessage);
    responseMessage.textContent =
      'Invalid: Please enter a valid user ID number.';
    // responseMessage.dataset.status = 'invalid';
    return resultsContainer;
  }

  // resultsContainer.appendChild(responseMessage);
  // responseMessage.textContent = 'Loading posts...';
  // responseMessage.classList.add('loading');

  // resultsContainer.appendChild(loading);
  error.innerHTML = '';
  resultsContainer.innerHTML = '';
  error.appendChild(responseMessage);
  responseMessage.textContent = 'Loading posts...';
  responseMessage.dataset.status = 'loading';

  // if (isLoading === true) {
  //   responseMessage.textContent = 'Loading posts...';
  //   responseMessage.classList.add('loading');
  //   resultsContainer.appendChild(responseMessage);
  // }

  // resultsContainer.textContent = 'Loading posts...';

  try {
    const matchingPosts = await getPosts(userId);

    // userInput.value = '';
    // Map through posts and return only Title and body

    const postsItems = matchingPosts.map((post) => {
      return { title: post.title, body: post.body };
    });

    if (postsItems.length === 0) {
      error.innerHTML = '';
      resultsContainer.innerHTML = '';
      error.appendChild(responseMessage);
      responseMessage.textContent = 'No posts found';
      delete responseMessage.dataset.status;
      return resultsContainer;
    }
    // Map through each post object, create list and append both title
    // and paragraph (body) to it.
    const ol = document.createElement('ol');
    ol.classList.add('list-item');

    const heading = document.createElement('h2');
    heading.classList.add('heading');
    heading.textContent = `Results for UserId ${userId}:`;

    postsItems.map((item) => {
      error.innerHTML = '';
      resultsContainer.innerHTML = '';
      const li = document.createElement('li');
      const postTitle = document.createElement('p');
      postTitle.classList.add('title');
      postTitle.textContent = item.title;
      const postBody = document.createElement('p');
      postBody.classList.add('post-body');
      postBody.textContent = item.body;

      li.appendChild(postTitle);
      li.appendChild(postBody);
      ol.appendChild(li);

      resultsContainer.appendChild(heading);
      resultsContainer.appendChild(ol);
      return resultsContainer;
    });
  } catch (error) {
    // console.log(error.message);
    resultsContainer.innerHTML = '';

    responseMessage.textContent = error.message;
    resultsContainer.appendChild(responseMessage);
    // resultsContainer.textContent = 'No posts found';
    return resultsContainer;
    // return `${error.message}`;
  }
}

loadPostBtn.addEventListener('click', showPosts);
