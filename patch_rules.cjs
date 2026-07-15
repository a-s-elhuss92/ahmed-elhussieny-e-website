const fs = require('fs');
let content = fs.readFileSync('firestore.rules', 'utf8');

const updatedCourseRules = `
    match /courses/{courseId} {
      allow read: if true; 
      allow create: if isSignedIn() && isValidId(courseId) && isValidCourse(incoming()) && incoming().authorId == request.auth.uid;
      allow update: if (isAdmin() || (isSignedIn() && existing().authorId == request.auth.uid && incoming().authorId == request.auth.uid)) && isValidId(courseId) && isValidCourse(incoming());
      allow delete: if isAdmin() || (isSignedIn() && existing().authorId == request.auth.uid);
    }
`;

content = content.replace(/match \/courses\/\{courseId\} \{[\s\S]*?\}/, updatedCourseRules.trim());
fs.writeFileSync('firestore.rules', content);
