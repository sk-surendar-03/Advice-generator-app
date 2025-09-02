# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.


### The challenge
Your challenge is to build out this advice generator app using the [Advice Slip API](https://api.adviceslip.com) and get it looking as close to the design as possible.

Users should be able to:
- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon


### Screenshot
 
![Mobile Design](/screenshot-mobile.png)
![Desktop Design](/screenshot-desktop.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with
- Semantic HTML5 markup  
- CSS custom properties  
- Flexbox  
- Mobile-first workflow  
- JavaScript (fetch API, async/await)


### What I learned
While building this project I learned:
- How to fetch data from a public API using `fetch()` and `async/await`.  
- How to handle API caching with `{ cache: "no-cache" }`.  
- How to update DOM elements dynamically.  
- Mobile-first responsive design techniques.


To see how you can add code snippets, see below:


Example code I’m proud of:
```js
const response = await fetch("https://api.adviceslip.com/advice", { cache: "no-cache" });
const data = await response.json();
adviceId.textContent = `Advice #${data.slip.id}`;
adviceText.textContent = `"${data.slip.advice}"`;

###Continued development

  *For future improvements, I want to:
  *Add animations when new advice loads
  *Implement local storage to save favorite advice
  *Improve accessibility and keyboard navigation

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)

## Acknowledgments

Big thanks to Frontend Mentor for providing the challenge and to the open-source community for helpful resources.
