# Certificate Images

Place your certificate screenshots/photos here.

| File                  | Description          |
| --------------------- | -------------------- |
| python-cert.jpg       | Python Certification |
| java-cert.jpg         | Java Certification   |
| sql-cert.jpg          | SQL Certification    |

## How to add your certificates:

1. Drop your certificate image here (e.g., `python-cert.jpg`)
2. Open `src/pages/Home.jsx`
3. Uncomment the import at the top:
   ```js
   import pythonCertImg from '../assets/certificates/python-cert.jpg'
   ```
4. In the CERTIFICATIONS array, set:
   ```js
   img: pythonCertImg,
   ```

Supported formats: .jpg, .png, .webp
