# MEDP33100 - Final Project: Public Archive

## Live Demo

- https://final-project-0gm4.onrender.com

## Project Overview

- Once users enter the site they will be asked to write a message and input the year it was written. The purpose of the site to collect all the messages users have written and allow them to random messages once they click the floating bottles.

## Endpoints

- I have two API endpoints, one of the is GET/entries and the other POST/entries. GET/entries retrieves all messages stored in MongoDB, fetches all entries from the entries collection, sorts messages from newest to oldest, and returns the entries in JSON format. POST/entries submits a anonymous message to the archive, recieves a message and year from the submission form, checks that the message isn't empty, makes sure the message is not longer than 500 words, ensure's the year is valid, saves the new message into MongoDB

## Technologies Used

- List the technologies and tools used in the project:
    - **Languages**: HTML, CSS, JavaScript, Node.js, Express.js, Handlebars, MongoDB, Mongoose, JSON, and Github
    - **Libraries**: I use this animation for water: https://codepen.io/n_c_/pen/eYmyWON
    - **Other**: I used Chatgpt to alter the image for my bottle. It had a white background so I had the AI take it off and then I downloaded the new image.
## Credits

- Pirate music is made by Raizen: https://audio.com/raizen-phonk/audio/the-pirate-ship
  I used these tutorials to help with my asssignment: 
- https://mongoosejs.com/docs/connections.html?utm_ 
- https://expressjs.com/en/guide/using-middleware/?utm_  
- https://expressjs.com/en/guide/routing/?utm_  
- https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events?utm_     -   https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch?utm_ 
- https://handlebarsjs.com/guide/expressions.html?utm_
- Acknowledge any resources, tutorials, or references you used to help complete the project.

## Future Enhancements

- I would've liked to have added more pirate theme elements, maybe another css animation. I think have a counter on the top of the screen displaying how many bottles you collected so far could be good too.
