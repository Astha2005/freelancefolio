# Product Requirements Document

## Product goal

Allow a user to create a professional public portfolio without maintaining custom code.

## Functional requirements

FR-01 Registration and login
FR-02 JWT authentication and logout
FR-03 Profile create/update
FR-04 Project create/read/update/delete
FR-05 Portfolio publish/unpublish
FR-06 Public portfolio retrieval
FR-07 Responsive navigation and forms

## Acceptance criteria

- Valid users can register and log in.
- Private APIs require a valid token.
- Users can only modify their own resources.
- Unpublished portfolios return 404 publicly.
- Project and profile changes persist in MongoDB.
