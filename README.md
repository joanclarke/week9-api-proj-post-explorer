# week9-api-proj-post-explorer

# Post Explorer

An app that allows users to look up posts from authors using the author’s ID number.

## About the Project

This is an API project created as part of a Web Development course at the ‘Week 9 - part 7A: Async JavaScript and APIs’ mark.
The project allows users to input the author’s ID number and retrieve all the resulting posts connected to it.

## Project features:

- Searching by user ID
- Displaying posts
- Handling loading, empty results, and errors.
- Each API post contains the four fields listed, while the app displays only the title and body.

  | Field  | Meaning                  |
  | ------ | ------------------------ |
  | userId | The author’s ID          |
  | id     | The individual post’s ID |
  | title  | The post’s title         |
  | body   | The post’s content       |

## Technology used:

- HTML
- CSS
- JavaScript (ES6+)
- JSONPlaceholder API
- Git & GitHub

## Testing

You can test scenarios by:

1. Leaving the input field blank or
2. Typing in or selecting the number 2 in the input field, or
3. Typing in or selecting the number 9999 in the input field
   Then clicking the ‘Load Posts’ button to view post results or an error message.
   You can also try searching for a different user after results are already displayed and clicking while offline.

   | Test                    | Expected results              |
   | ----------------------- | ----------------------------- | --- | ------- | ----------------------------------------- |
   | Leave input blank       | “Enter a user ID”             |     | Enter 2 | Ten posts showing their titles and bodies |
   | Enter 9999              | “No posts found”              |
   | Search for another user | Previous results are replaced |
   | Click while offline     | “No internet connection”      |

## How to Run:

To run the application, open index.html using Live Server in VS Code

## What I’ve learnt:

Working on this project has helped in building my problem-solving skills, as I have had to do multiple rounds of research for the many issues that arose during the creation process. I also strengthened my skills in using async/await and displaying API data through the DOM.
