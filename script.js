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
const postResults = document.querySelector('#post-results');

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
  if (isNaN(userId)) {
    errorMessage.innerHTML = '';
    resultsContainer.innerHTML = '';
    errorMessage.appendChild(responseMessage);
    responseMessage.textContent =
      'Invalid: Please enter a valid user ID number.';
    responseMessage.dataset.status = 'invalid-request';
    return errorMessage;
  }

  // Display message when result is loading
  errorMessage.innerHTML = '';
  resultsContainer.innerHTML = '';
  errorMessage.appendChild(responseMessage);
  responseMessage.textContent = 'Loading posts...';
  responseMessage.dataset.status = 'loading';
  // Create heading for resultsContainer.
  const heading = document.createElement('h2');
  heading.classList.add('heading');
  heading.textContent = `Results for UserId ${userId}:`;
  // create ordered list
  const ol = document.createElement('ol');
  ol.classList.add('list-item');

  // Use try catch to receive and display only Title and body
  // or error message if there is an isSecureContext.
  try {
    const matchingPosts = await getPosts(userId);
    const postsItems = matchingPosts.map((post) => {
      return { title: post.title, body: post.body };
    });
    // Send message if no post is found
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

    // create ordered list and append, append it to results container and return it.
    postsItems.forEach((item) => {
      // resultsContainer.innerHTML = '';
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
    });
    // Clear error message.
    errorMessage.innerHTML = '';
    // Append heading to CSSContainerRule.
    resultsContainer.appendChild(heading);
    // Append completed list to CSSContainerRule.
    resultsContainer.appendChild(ol);
  } catch (error) {
    // Show message if there is no internet connection.
    if (!navigator.onLine) {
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
