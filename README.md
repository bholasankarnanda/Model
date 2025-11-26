# Model Project

Welcome to the Model project! This is a TypeScript-based web application that features an interactive dialog modal with form validation.

## 📋 Project Overview

This project demonstrates a modern web application with:

- Interactive modal dialog forms
- TypeScript for type-safe JavaScript
- Responsive CSS styling
- Form input validation

## 📁 Project Structure

```
model/
├── index.html                 # Main HTML file
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── README.md                  # This file
└── assets/
    ├── css/
    │   └── style.css          # Main stylesheet
    ├── js/
    │   ├── app.js             # Compiled JavaScript
    │   └── app.d.ts           # TypeScript declarations
    ├── ts/
    │   └── app.ts             # Main TypeScript source
    └── video/
        └── dialogbox.mp4      # Demo video
```

## 🎯 Features

### HTML Structure (`index.html`)

- HTML5 semantic structure with a dialog element
- Interactive form with multiple input types:
  - Text input for full name
  - Email input for email address
  - Number input for phone number
  - Select dropdowns for country and state selection
  - Checkboxes for programming language selection
  - Textarea for user expectations
  - Submit button

### TypeScript (`assets/ts/app.ts`)

- Type-safe modal dialog management
- Event listeners for showing and closing the modal
- Console logging for user interactions
- Proper TypeScript type annotations with HTMLDialogElement

### Styling (`assets/css/style.css`)

- Modern CSS with flexbox layouts
- Responsive design
- Purple-themed color scheme (rgb(92, 92, 208))
- Smooth transitions and hover effects
- Border-radius for modern rounded corners
- Centered modal dialog

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

1. Clone the repository:

```bash
git clone https://github.com/bholasankarnanda/Model.git
cd model
```

2. Install dependencies:

```bash
npm install
```

### Running the Project

To start the development server:

```bash
npm start
```

This will launch the project using lite-server on your local machine.

### Building TypeScript

To compile TypeScript with watch mode:

```bash
npm run build
```

## 📹 Demo Video

Here's a demonstration of the dialog box in action:

<video width="100%" controls>
  <source src="./assets/video/dialogbox.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

This demo shows:

- The "Fill Your Detail" button interaction
- Modal dialog opening and closing
- Form elements display
- User interactions with the dialog

## 📦 Dependencies

### Development Dependencies

- **lite-server** (^2.6.1) - Simple local development server

### Dependencies

- **ts-node** (^10.9.2) - TypeScript execution for Node.js

### DevDependencies

Listed in `package.json`

## 🔧 Technologies Used

- **TypeScript** - Type-safe JavaScript
- **HTML5** - Semantic markup with dialog element
- **CSS3** - Modern styling with flexbox
- **JavaScript** - Interactive functionality

## 📖 Usage

1. Click the "Fill Your Detail" button to open the modal dialog
2. Fill out the form with your information:
   - Enter your full name
   - Enter your email address
   - Enter your phone number
   - Select your country
   - Select your state
   - Enter your PIN
   - Select your programming language skills
   - Enter your expectations
3. Click the "Close" button to close the dialog
4. Submit your information when ready

## 🐛 Browser Support

This project uses the HTML5 Dialog API. It works best in modern browsers:

- Chrome/Edge 37+
- Firefox 98+
- Safari 15.4+

## 🔗 Links

- **Repository**: https://github.com/bholasankarnanda/Model
- **Issues**: https://github.com/bholasankarnanda/Model/issues

## 👨‍💻 Author

Bhola Sankar Nanda

---

**Last Updated**: November 26, 2025

Enjoy using the Model project! 🎉
