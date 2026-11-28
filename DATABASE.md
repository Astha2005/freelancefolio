# Database Design

## Collections

### users

- name
- email unique
- passwordHash
- timestamps

### portfolios

- userId unique
- username unique
- headline and bio
- location and profile image
- skills
- contact and social links
- published

### projects

- userId indexed
- title
- description
- technologies
- image and external URLs
- timestamps
