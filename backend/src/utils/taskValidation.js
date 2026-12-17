export const PRIORITIES = ['Low', 'Medium', 'High'];
export const STATUSES = ['Pending', 'In Progress', 'Completed'];

export function validateTaskInput(input, { partial = false } = {}) {
  const errors = [];
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return ['Request body must be a JSON object.'];
  }

  if (!partial || Object.hasOwn(input, 'title')) {
    if (typeof input.title !== 'string' || !input.title.trim()) {
      errors.push('Title is required.');
    } else if (input.title.trim().length > 100) {
      errors.push('Title must be 100 characters or fewer.');
    }
  }

  if (Object.hasOwn(input, 'description') &&
      (typeof input.description !== 'string' || input.description.length > 1000)) {
    errors.push('Description must be text with at most 1000 characters.');
  }
  if (Object.hasOwn(input, 'priority') && !PRIORITIES.includes(input.priority)) {
    errors.push(`Priority must be one of: ${PRIORITIES.join(', ')}.`);
  }
  if (Object.hasOwn(input, 'status') && !STATUSES.includes(input.status)) {
    errors.push(`Status must be one of: ${STATUSES.join(', ')}.`);
  }
  if (Object.hasOwn(input, 'dueDate') && input.dueDate !== '' && input.dueDate !== null) {
    if (Number.isNaN(Date.parse(input.dueDate))) errors.push('Due date must be a valid date.');
  }
  return errors;
}
