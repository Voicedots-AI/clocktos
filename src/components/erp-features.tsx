import styles from "./erp-features.module.css";

// Feature names and order from the Clocktos profile brochure, pages 5–6.
const features = [
  "Student Enrollment and Retention",
  "Curriculum Management and Regulations",
  "NEP Compliant Academic Management",
  "Staff Schedule and Workload",
  "Students Attendance and Marks",
  "Semester Marks with Result Analysis",
  "Question Bank Management",
  "Online Examination",
  "Digital Evaluation",
  "Controller of Examinations",
  "Communication and Collaboration Management",
  "Feedback Management",
  "Library Management",
  "Finance and Accounting Management",
  "Human Resource Management",
  "Event and Club Management",
  "Purchase and Asset Management",
  "Transport Management",
  "Hostel and Gate Pass",
  "Parents Alert (SMS, WhatsApp, Voice, Push Notification, Email)",
  "Visitor Management System",
  "Inwards Letters, Follow-up and Reminders",
  "Ticketing System",
  "Office Management - Certificates",
  "Placement and Internship",
  "Alumni and Advancement",
  "Extra Curricular Management",
  "Student Counseling",
  "Mentor - Mentee Management",
  "Grievances Management",
  "Task Allocation, Approval and Status Management",
  "Research and Development Management",
  "Infrastructure and Venue Management",
  "Medical Care Management",
  "Admin Kit, Security and Data Privacy",
  "AI Based Dashboard",
  "Black Box Controllers",
  "Third Party APIs Integration",
];

export function ErpFeatures() {
  return (
    <section id="erp-features" className={styles.section} aria-labelledby="erp-features-title">
      <div className="container">
        <header className={styles.heading}>
          <h2 id="erp-features-title">Clocktos ERP <span>Features</span></h2>
          <span className={styles.count}>38 features</span>
        </header>
        <ol className={styles.features}>
          {features.map((feature, index) => (
            <li key={feature} className={styles.feature}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{feature}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
