# Project Screenshots

Place your project screenshots here.

Naming convention and how to import in Home.jsx:

| File                         | Description                    |
| ---------------------------- | ------------------------------ |
| student-management.png       | Student Management System      |
| portfolio.png                | Portfolio Website screenshot   |

## How to add your screenshots:

1. Drop your image file in this folder (e.g., `student-management.png`)
2. Open `src/pages/Home.jsx`
3. Uncomment the import at the top:
   ```js
   import studentMgmtImg from '../assets/projects/student-management.png'
   ```
4. In the PROJECTS array, set:
   ```js
   img: studentMgmtImg,
   ```

Supported formats: .png, .jpg, .webp
