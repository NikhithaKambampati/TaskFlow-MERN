# Manual test checklist

- [ ] API health endpoint returns success.
- [ ] Empty task title is rejected.
- [ ] A valid task can be created.
- [ ] New task appears after refresh (MongoDB persistence).
- [ ] Search matches title and description.
- [ ] Status filter returns matching tasks.
- [ ] Priority filter returns matching tasks.
- [ ] Task title, description, priority, status, and due date can be edited.
- [ ] Task can be marked completed and moved back to pending.
- [ ] Task can be deleted after confirmation.
- [ ] Invalid task ID returns HTTP 400.
- [ ] Unknown task ID returns HTTP 404.
- [ ] Unknown API route returns HTTP 404.
