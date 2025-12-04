/*
  Usage Instructions for AboutIntroSection Component:

  1. First, make sure you have React and ReactDOM included in your project.
     If you're not already using React, you'll need to add it to your project:
     
     <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
     <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
     <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

  2. Include the AboutIntroSection component in your HTML file by adding this script tag:
     
     <script src="/assets/AboutIntroSection.js"></script>

  3. Create a container div in your HTML where you want to place the component:
     
     <div id="about-intro-section"></div>

  4. Add this script to render the component:
     
     <script type="text/babel">
       const { createElement } = React;
       const { createRoot } = ReactDOM;
       const root = createRoot(document.getElementById('about-intro-section'));
       root.render(<AboutIntroSection />);
     </script>

  5. For integration with your existing index.html, you would typically:
     a. Add the component script reference in the head or before the closing body tag
     b. Place the container div where you want the section to appear (e.g., right after the hero section)
     c. Add the rendering script

  Example placement in index.html:
  <!-- Place this where you want the section to appear -->
  <div id="about-intro-section"></div>

  <!-- Place these scripts before the closing body tag -->
  <script src="/assets/AboutIntroSection.js"></script>
  <script type="text/babel">
    const { createElement } = React;
    const { createRoot } = ReactDOM;
    const root = createRoot(document.getElementById('about-intro-section'));
    root.render(<AboutIntroSection />);
  </script>
*/