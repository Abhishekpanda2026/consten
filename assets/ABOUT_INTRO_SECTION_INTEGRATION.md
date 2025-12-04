# AboutIntroSection Component Integration Guide

This guide explains how to integrate the AboutIntroSection component into your existing consten website.

## Files Created

1. `AboutIntroSection.js` - React component version
2. `AboutIntroSectionVanilla.js` - Vanilla JavaScript version (recommended for current site)
3. `about-intro-section.css` - Additional CSS for styling
4. `integration-example.html` - Complete example of integration
5. `AboutIntroSectionUsage.js` - Usage instructions for React version

## Integration Steps (Vanilla JavaScript Version - Recommended)

1. **Include the CSS file** in your HTML `<head>` section:
   ```html
   <link rel="stylesheet" href="/assets/about-intro-section.css">
   ```

2. **Add a container div** in your HTML where you want the component to appear (typically after the hero section):
   ```html
   <div id="about-intro-section"></div>
   ```

3. **Include the JavaScript file** before the closing `</body>` tag:
   ```html
   <script src="/assets/AboutIntroSectionVanilla.js"></script>
   ```

4. **Initialize the component** by adding this script (also before the closing `</body>` tag):
   ```html
   <script>
     document.addEventListener('DOMContentLoaded', function() {
       const targetElement = document.getElementById('about-intro-section');
       if (targetElement) {
         targetElement.appendChild(initAboutIntroSection());
       }
     });
   </script>
   ```

## Integration Steps (React Version)

If you decide to convert your site to React:

1. Include React and ReactDOM:
   ```html
   <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
   <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
   <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
   ```

2. Include the component:
   ```html
   <script src="/assets/AboutIntroSection.js"></script>
   ```

3. Create a container div:
   ```html
   <div id="about-intro-section"></div>
   ```

4. Render the component:
   ```html
   <script type="text/babel">
     const { createElement } = React;
     const { createRoot } = ReactDOM;
     const root = createRoot(document.getElementById('about-intro-section'));
     root.render(<AboutIntroSection />);
   </script>
   ```

## Styling Notes

The component uses Tailwind-like utility classes. The accompanying CSS file (`about-intro-section.css`) provides these styles for sites that don't use Tailwind CSS directly.

## Customization

To customize the component:

1. Modify the text content in `AboutIntroSectionVanilla.js`
2. Adjust colors by changing the `bg-blue-500` and `bg-green-500` classes to your preferred color classes
3. Adjust sizing by modifying the width and height classes
4. Update the button link destination in the click event handler

## Mobile Responsiveness

The component is responsive by default:
- On mobile: Shapes are centered on top, text below
- On desktop: Left shapes & right text side-by-side

## Browser Support

The component works in all modern browsers. For older browsers, you may need to add polyfills for some JavaScript features.

## Troubleshooting

1. If styles aren't applying, ensure the CSS file is properly linked
2. If the component doesn't appear, check that the container div ID matches
3. If the button doesn't work, verify the click event handler targets the correct element