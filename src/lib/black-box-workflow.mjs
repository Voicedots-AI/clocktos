export const blackBoxScenarios = [
  { id: 'attendance', label: 'Attendance & timetables', input: 'Attendance below configured threshold', rule: 'Check attendance rules', kind: 'alert', feature: 'Proactive alert', title: 'Attendance exception flagged', detail: 'Clocktos brings the attendance exception to the faculty mentor, with a student follow-up to review.', facts: [['Notify', 'Faculty mentor'], ['Next action', 'Student follow-up'], ['Context', 'Attendance exception']] },
  { id: 'exams', label: 'Exams & assessments', input: 'Assessment marks awaiting submission', rule: 'Check assessment deadlines', kind: 'reminder', feature: 'Scheduled reminder', title: 'Prompt the next submission', detail: 'A reminder prompts the responsible faculty to submit pending marks before the institution-configured review deadline.', facts: [['Send to', 'Responsible faculty'], ['Timing', 'Before the configured deadline'], ['Coordinator', 'Examination coordinator']] },
  { id: 'finance', label: 'Finance & fees', input: 'Fee payment pending past the due date', rule: 'Check configured fee due dates', kind: 'task', feature: 'Assigned follow-up', title: 'Route the account follow-up', detail: 'An overdue-fee follow-up is routed to the accounts team so the pending payment has a clear owner and a recorded next step.', facts: [['Assigned to', 'Accounts team'], ['Task', 'Account follow-up'], ['Status', 'Awaiting team review']] },
  { id: 'admissions', label: 'Admissions & campus', input: 'Application documents awaiting review', rule: 'Check application requirements', kind: 'review', feature: 'Guided review task', title: 'Move the application forward', detail: 'The assigned admissions officer receives a review task with the next steps to work through.', facts: [['Owner', 'Admissions team']], checklist: ['Verify uploaded documents', 'Request missing information', 'Record the review outcome'] },
];

/** @typedef {{ x: number, y: number, width: number, height: number }} Rect */
/**
 * Every input ends at the same controller port. Mobile paths use a side gutter
 * so signals never cross another input button.
 * @param {Rect[]} inputs @param {Rect} processor @param {Rect} output
 * @param {number} width @param {boolean} stacked
 */
export function blackBoxPaths(inputs, processor, output, width, stacked) {
  const entry = stacked ? { x: processor.x + processor.width / 2, y: processor.y } : { x: processor.x, y: processor.y + processor.height / 2 };
  const branches = inputs.map(input => {
    const x = input.x + input.width, y = input.y + input.height / 2;
    if (stacked) {
      const gutter = width - 16;
      return `M ${x} ${y} H ${gutter} V ${entry.y - 16} H ${entry.x} V ${entry.y}`;
    }
    const bend = x + (entry.x - x) * .55;
    return `M ${x} ${y} C ${bend} ${y} ${bend} ${entry.y} ${entry.x} ${entry.y}`;
  });
  const outgoing = stacked
    ? `M ${processor.x + processor.width / 2} ${processor.y + processor.height} V ${output.y}`
    : `M ${processor.x + processor.width} ${entry.y} H ${output.x}`;
  return { branches, outgoing, entry };
}
