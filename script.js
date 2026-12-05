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
const errorMessage = document.querySelector('#error');
const resultsContainer = document.querySelector('#results-container');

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
  // Display message when the load post btn is clicked and input field is empty
  if (inputString === '') {
    errorMessage.innerHTML = '';
    resultsContainer.innerHTML = '';
    errorMessage.appendChild(responseMessage);
    responseMessage.textContent = 'Enter a user ID';
    responseMessage.dataset.status = 'invalid-request';
    return errorMessage;
  }

  const userId = Number(inputString);
  userInput.value = '';

  // Display message when result is loading
  errorMessage.innerHTML = '';
  resultsContainer.innerHTML = '';
  errorMessage.appendChild(responseMessage);
  responseMessage.textContent = 'Loading posts...';
  responseMessage.dataset.status = 'loading';

  // Display message when input is invalid
  if (isNaN(userId)) {
    errorMessage.innerHTML = '';
    resultsContainer.innerHTML = '';
    errorMessage.appendChild(responseMessage);
    responseMessage.textContent =
      'Invalid: Please enter a valid user ID number.';
    responseMessage.dataset.status = 'invalid-request';
    return errorMessage;
  }

  const heading = document.createElement('h2'); // Create heading for resultsContainer.
  heading.classList.add('heading');
  heading.textContent = `Results for UserId ${userId}:`;
  const ol = document.createElement('ol'); // create ordered list
  ol.classList.add('list-item');

  // Use try catch to receive and display only Title and body
  // or error message if there is an isSecureContext.
  try {
    const matchingPosts = await getPosts(userId);
    const postsItems = matchingPosts.map((post) => {
      return { title: post.title, body: post.body };
    });
    // Display message when no post is found
    if (postsItems.length === 0) {
      errorMessage.innerHTML = '';
      resultsContainer.innerHTML = '';
      errorMessage.appendChild(responseMessage);
      responseMessage.textContent = 'No posts found';
      responseMessage.dataset.status = 'not-found';
      return errorMessage;
    }
    // For each post object, create a list item and append both title
    // and paragraph (body) to the list.
    postsItems.forEach((item) => {
      const postTitle = document.createElement('p');
      postTitle.classList.add('title');
      postTitle.textContent = item.title;
      const postBody = document.createElement('p');
      postBody.classList.add('post-body');
      postBody.textContent = item.body;

      // create list items and append them to ol.
      const li = document.createElement('li');
      li.appendChild(postTitle);
      li.appendChild(postBody);
      ol.appendChild(li);
    });
    errorMessage.innerHTML = ''; // Clear error message.
    resultsContainer.appendChild(heading); // Append heading to container.
    resultsContainer.appendChild(ol); // Append completed list to Container.
  } catch (error) {
    // Show message if there is no internet connection.
    if (!navigator.onLine) {
      errorMessage.innerHTML = '';
      resultsContainer.innerHTML = '';
      responseMessage.textContent = 'No internet connection';
      errorMessage.appendChild(responseMessage);
      responseMessage.dataset.status = 'no-internet';
      return errorMessage;
    } else {
      errorMessage.innerHTML = '';
      responseMessage.textContent = error.message;
      errorMessage.appendChild(responseMessage);
      responseMessage.dataset.status = 'response-fail';
      return errorMessage;
    }
  }
}

loadPostBtn.addEventListener('click', showPosts);

// Information for using dataset here: https://share.google/aimode/C44QxmSdHP9HxJIfW

// https://share.google/aimode/YVEjFIpRZ2We6CBBe
