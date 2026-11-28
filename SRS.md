# Software Requirements Specification

## 1. Introduction

FreelanceFolio is a full-stack MERN application for freelance portfolio management.

## 2. User classes

- Guest: browse public portfolios and access authentication
- Freelancer: manage a private profile and projects

## 3. Functional requirements

FR-01 Register with name, email, and password
FR-02 Login and receive a session token
FR-03 Read and update profile
FR-04 Create, read, update, and delete projects
FR-05 Publish or unpublish a portfolio
FR-06 Display published portfolio publicly

## 4. Non-functional requirements

NFR-01 Passwords must be hashed
NFR-02 Private APIs require authorization
NFR-03 Interfaces must work from 320px upward
NFR-04 HTML and API errors must be handled visibly
NFR-05 Production secrets must not be committed
