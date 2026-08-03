# Interactive Registration Form

## Project Description

This project is an interactive registration form built with HTML, CSS, and JavaScript. The purpose of this project was to practice form handling, DOM manipulation, validation, event listeners, and browser storage.

The form allows users to enter a username, email, password, and confirm password. It provides real-time validation feedback, displays user-friendly error messages, checks password requirements, and stores the username using localStorage.

## Features

- Username validation
- Email format validation
- Password requirement validation
- Confirm password matching
- Real-time validation while typing
- Custom error messages
- Visual feedback using valid and invalid input styles
- Password requirement hint when selecting the password field
- Saves and retrieves username using localStorage
- Success message after successful registration


# Reflection Questions

## 1. How did event.preventDefault() help in handling form submission?

The `event.preventDefault()` method prevented the browser's default form submission behavior. Normally, submitting a form refreshes the page and sends the information away immediately. By using `event.preventDefault()`, I was able to stop the page refresh and run my own JavaScript validation first.

This allowed the program to check if all fields were valid before completing the registration process. It also allowed me to display custom error messages and show a success message without losing the user's information.


## 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

HTML5 validation uses built-in attributes such as:

- `required`
- `minlength`
- `maxlength`
- `type="email"`
- `pattern`

These attributes allow the browser to perform basic validation automatically.

JavaScript validation provides more control and allows developers to create customized validation rules, custom error messages, and real-time feedback while the user is entering information.

Using both is helpful because HTML5 validation provides a simple first layer of protection, while JavaScript allows a better user experience with more detailed feedback and control over how validation works.


## 3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?

I used `localStorage` to save the username after the form was successfully submitted.

The username was stored using:

```javascript
localStorage.setItem("savedUsername", username.value.trim());

4. Describe a challenge you faced in implementing the real-time validation and how you solved it.
One challenge I faced was getting the password requirement hint to appear when the user clicked inside the password field. The JavaScript logic was correct, but the CSS was preventing the message from displaying properly.
I solved the issue by debugging the connection between my HTML, CSS, and JavaScript. I checked that the element IDs matched, verified that JavaScript could access the password hint element, and adjusted the CSS so JavaScript could control when the hint appeared and disappeared.
This helped me better understand how HTML, CSS, and JavaScript work together when creating interactive web pages.
5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
I created separate error message areas for each input field and used JavaScript functions to update those messages when validation failed.
The messages were written clearly so users could understand what needed to be fixed. For example:
"Username is required."
"Please enter a valid email address."
"Password needs an uppercase letter, lowercase letter, and number."
"Passwords do not match."
The messages only appear when a user enters invalid information, and they are removed once the input becomes valid. This provides immediate feedback and helps users correct mistakes without confusion.
Technologies Used
HTML5
CSS3
JavaScript
DOM Manipulation
Local Storage
Author
Created as part of a JavaScript/Frontend development project.