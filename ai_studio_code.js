rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() { return request.auth != null; }
    
    match /products/{id} {
      allow read: if true;
      allow write: if isAuthenticated();
    }
    
    match /orders/{id} {
      allow read: if true;
      allow create: if true;
      allow update: if isAuthenticated();
    }

    match /settings/{id} {
      allow read: if true;
      allow write: if isAuthenticated();
    }
  }
}