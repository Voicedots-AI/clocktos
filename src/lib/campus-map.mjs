export const campusPillars = [
  {
    "id": "admissions",
    "name": "Admissions & Student Lifecycle",
    "description": "Enquiry, application, document review, admission workflows, student records, attendance, mentoring, communication and alumni relationships.",
    "defaultArea": "admissions"
  },
  {
    "id": "academic",
    "name": "Academic & Learning Intelligence",
    "description": "Curriculum configuration, credits, regulations, teaching plans, faculty timetables, OBE, learning support, assessment and student progression.",
    "defaultArea": "academics"
  },
  {
    "id": "examinations",
    "name": "Examinations & Quality Assurance",
    "description": "Question banks, online exams, digital evaluation, semester results, CO/PO attainment and evidence-ready accreditation reporting.",
    "defaultArea": "examinations"
  },
  {
    "id": "operations",
    "name": "Finance, HR & Governance",
    "description": "Fee collection, financial reports, payroll, workforce records, procurement, assets, approvals and administrative accountability.",
    "defaultArea": "finance"
  },
  {
    "id": "campus",
    "name": "Campus Life & Services",
    "description": "Libraries, hostels, transport, access management, security, events, facilities, visitor management and service requests.",
    "defaultArea": "campus-services"
  },
  {
    "id": "community",
    "name": "Career, Research & Community",
    "description": "Placement, internships, alumni, research, mentorship, clubs, feedback and student welfare.",
    "defaultArea": "career-placements"
  }
];

export const campusAreas = [
  {
    "id": "governance",
    "name": "Governance",
    "pillar": "operations",
    "title": "An approval is recorded.",
    "description": "An institutional approval brings the responsible academic, finance and campus teams into a shared workflow.",
    "steps": [
      "Approval recorded",
      "Clocktos brings the decision into shared context",
      "Responsible teams can review the next steps"
    ],
    "outputs": [
      "academics",
      "finance",
      "campus-services"
    ]
  },
  {
    "id": "admissions",
    "name": "Admissions",
    "pillar": "admissions",
    "title": "A student joins the campus.",
    "description": "An admission links the new student record with academic allocation, fee records and campus service requirements.",
    "steps": [
      "Admission confirmed",
      "Clocktos connects the student record",
      "Academic, finance and campus teams receive context"
    ],
    "outputs": [
      "academics",
      "finance",
      "campus-services"
    ]
  },
  {
    "id": "academics",
    "name": "Academics",
    "pillar": "academic",
    "title": "A teaching plan is updated.",
    "description": "A teaching plan connects faculty schedules, assessment planning and the support behind student progression.",
    "steps": [
      "Teaching plan updated",
      "Clocktos aligns the academic context",
      "Faculty, examinations and student support can coordinate"
    ],
    "outputs": [
      "faculty",
      "examinations",
      "student-success"
    ]
  },
  {
    "id": "examinations",
    "name": "Examinations",
    "pillar": "examinations",
    "title": "Results bring the next steps into view.",
    "description": "A published result connects academic review, faculty assessment, student guidance and institutional oversight.",
    "steps": [
      "Results published",
      "Clocktos connects assessment outcomes",
      "Academic, faculty, student support and governance teams can review"
    ],
    "outputs": [
      "academics",
      "faculty",
      "student-success",
      "governance"
    ]
  },
  {
    "id": "finance",
    "name": "Finance",
    "pillar": "operations",
    "title": "A fee status is updated.",
    "description": "A fee update connects admission records, examination fee review, student guidance and financial oversight.",
    "steps": [
      "Fee status updated",
      "Clocktos brings the account into shared context",
      "Admission, examination, student support and governance teams can review"
    ],
    "outputs": [
      "admissions",
      "examinations",
      "student-success",
      "governance"
    ]
  },
  {
    "id": "campus-services",
    "name": "Campus services",
    "pillar": "campus",
    "title": "A campus service is requested.",
    "description": "A service request brings student requirements, the associated account and administrative oversight together.",
    "steps": [
      "Service request recorded",
      "Clocktos connects the request and responsible teams",
      "Student support, finance and governance can coordinate"
    ],
    "outputs": [
      "student-success",
      "finance",
      "governance"
    ]
  },
  {
    "id": "student-success",
    "name": "Student success",
    "pillar": "admissions",
    "title": "A mentoring need is identified.",
    "description": "A student support need connects academic progress, the assigned faculty and relevant campus support.",
    "steps": [
      "Support need identified",
      "Clocktos brings student context together",
      "Academic, faculty and campus teams can coordinate"
    ],
    "outputs": [
      "academics",
      "faculty",
      "campus-services"
    ]
  },
  {
    "id": "career-placements",
    "name": "Career & placements",
    "pillar": "community",
    "title": "An internship is recorded.",
    "description": "An internship connects the student journey with academic planning and faculty guidance.",
    "steps": [
      "Internship recorded",
      "Clocktos connects the learning and career context",
      "Academic, faculty and student support teams can review"
    ],
    "outputs": [
      "academics",
      "faculty",
      "student-success"
    ]
  },
  {
    "id": "research-community",
    "name": "Research & community",
    "pillar": "community",
    "title": "A research activity is recorded.",
    "description": "A research activity connects faculty participation with academic context and institutional review.",
    "steps": [
      "Research activity recorded",
      "Clocktos brings participation into shared context",
      "Faculty, academics and governance can review"
    ],
    "outputs": [
      "faculty",
      "academics",
      "governance"
    ]
  },
  {
    "id": "faculty",
    "name": "Faculty",
    "pillar": "academic",
    "title": "A teaching allocation changes.",
    "description": "A revised teaching allocation connects course delivery with examination scheduling and student guidance.",
    "steps": [
      "Teaching allocation updated",
      "Clocktos aligns the teaching context",
      "Academic, examination and student support teams can coordinate"
    ],
    "outputs": [
      "academics",
      "examinations",
      "student-success"
    ]
  }
];

// These are scenario outputs, rather than every possible departmental relationship.
/** @param {string} id */
export function relatedAreas(id) {
  return campusAreas.find(area => area.id === id)?.outputs ?? [];
}

/** @param {number} index */
export function nodePosition(index) {
  const angle = -Math.PI / 2 + index * 2 * Math.PI / campusAreas.length;
  return { x: 400 + 280 * Math.cos(angle), y: 400 + 280 * Math.sin(angle) };
}

/** @param {number} index @param {boolean} [inbound] */
export function spokePath(index, inbound = false) {
  const point = nodePosition(index);
  return inbound ? `M ${point.x} ${point.y} L 400 400` : `M 400 400 L ${point.x} ${point.y}`;
}
