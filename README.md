# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)



## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon

### Screenshot
         
    
  **Desktop View**  
    ![Desktop screenshot](./screenshot-desktop.png)
    
  **Mobile View**  
    ![Mobile screenshot](./screenshot-mobile.png)

### Links

- Solution URL: [https://www.frontendmentor.io/solutions/advice-generator-app-solution-9o5yZRIXvq]

- Live Site URL: [https://sk-surendar-03.github.io/Advice-generator-app/]  


## My process

   I started this project by carefully reviewing the challenge requirements and the provided design files on Frontend Mentor. My first step was to structure the HTML with semantic tags to ensure accessibility and clarity. After that, I moved on to the CSS, where I focused on building a responsive, mobile-first layout using Flexbox and CSS Grid. I made sure that the card component stayed centered and looked good on both small and large screens.

Once the layout was complete, I implemented JavaScript to fetch advice from the Advice Slip API. I used async/await to handle the asynchronous request cleanly and updated the DOM dynamically whenever the dice button was clicked. To improve the user experience, I added hover states and transitions for the interactive elements.

Finally, I tested the app across different screen sizes and refined the design until it matched the challenge requirements.

### Built with
Semantic HTML5 markup

CSS custom properties

Flexbox

CSS Grid

Mobile-first workflow

JavaScript (fetch API)

### What I learned
While building this project, I learned:
How to fetch data from an external API (Advice Slip API).
Using async/await for cleaner asynchronous code.
Handling UI states (loading new advice, button hover effects).
Responsive layout techniques with Flexbox and Grid.

To see how you can add code snippets, see below:
```js
const getAdvice = async () => {
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  adviceText.innerText = `"${data.slip.advice}"`;
};

```


### Continued development
In future projects, I want to:

Explore React hooks for API fetching.

Add local storage so advice history is saved.

Improve animations when new advice appears.


### Useful resources

Advice Slip API
 – Official API documentation.

CSS Tricks Flexbox Guide
 – Helped me improve layout.

MDN Fetch API Docs
 – Clear explanation on using fetch.


## Author

- Website - [Advice-Generator](https://sk-surendar-03.github.io/Advice-generator-app/)
- Frontend Mentor - [Sk-surendar-03](https://www.frontendmentor.io/profile/sk-surendar-03)


## Acknowledgments
Thanks to Frontend Mentor for the challenge. Also, special thanks to the developer community for providing helpful discussions and tips on responsive layouts.