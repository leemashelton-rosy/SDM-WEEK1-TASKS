
erDiagram
    USERS ||--o{ POSTS : writes
    USERS ||--o{ COMMENTS : adds
    POSTS ||--o{ COMMENTS : contains

    USERS {
        ObjectId _id PK
        string username
        string email
        date createdAt
    }

    POSTS {
        ObjectId _id PK
        ObjectId userId FK
        string title
        string content
        date createdAt
    }

    COMMENTS {
        ObjectId _id PK
        ObjectId postId FK
        ObjectId userId FK
        string commentText
        date createdAt
    }
