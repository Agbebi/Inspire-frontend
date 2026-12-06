function display(value) {
  return value === undefined || value === null || value === "" ? "—" : value;
}

function getStudentName(student = {}) {
  return [student.firstName, student.middleName, student.lastName]
    .filter(Boolean)
    .join(" ");
}

function getGrade(average, gradingScale = []) {
  const score = Number(average);
  return gradingScale.find(
    (grade) => score >= grade.minScore && score <= grade.maxScore,
  );
}

const characterTraits = [
  "Attendance",
  "Punctuality",
  "Neatness",
  "Politeness",
  "Relationship with others",
  "Attentiveness",
];

const practicalSkills = [
  "Handwriting",
  "Drama",
  "Music",
  "Games & sports",
  "Hobbies",
];

function RatingTable({ title, items }) {
  return (
    <table className="report-rating-table">
      <thead>
        <tr>
          <th>{title}</th>
          <th>Grade</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item}>
            <td>{item}</td>
            <td />
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ResultPrintout({
  student = {},
  school = {},
  scores = [],
  cycle,
  caCount = 3,
  position,
  totalInClass,
  totalScore,
  averageScore,
  gradingScale = [],
  principalRemark,
}) {
  const computedTotal =
    totalScore ??
    scores.reduce((sum, score) => sum + (Number(score.total) || 0), 0);
  const computedAverage =
    averageScore ?? (scores.length ? computedTotal / scores.length : 0);
  const grade = getGrade(computedAverage, gradingScale);
  const className =
    student.className || student.currentClassId?.name || student.class || "";
  const classArm = student.classArm || student.currentClassId?.arm || "";
  const classPosition = position
    ? String(position).split(" out of ")[0]
    : "";
  const classSize = totalInClass || "";

  return (
    <article className="result-printout report-card-print">
      {school.logoUrl && (
        <img
          className="report-watermark"
          src={school.logoUrl}
          alt=""
          aria-hidden="true"
        />
      )}
      <div className="report-card-content">
      <header className="report-school-header">
        <div className="report-school-brand">
          {school.logoUrl && (
            <div className="report-school-logo-frame">
              <img className="report-school-logo" src={school.logoUrl} alt="" />
            </div>
          )}
          <div className="report-school-copy">
            <h1>{display(school.name || school.subDomain || "School")}</h1>
            {school.address && <p className="report-school-address">{school.address}</p>}
            {school.motto && <p className="report-motto">{school.motto}</p>}
          </div>
        </div>
        <div className="report-term-panel">
          <span>Student report card</span>
          <strong>{cycle?.term || "Academic report"}</strong>
          {cycle?.session && <small>{cycle.session}</small>}
        </div>
      </header>

      <section className="report-student-details" aria-label="Student details">
        <div>
          <span>Name of student</span>
          <strong>{display(getStudentName(student))}</strong>
        </div>
        <div>
          <span>House</span>
          <strong />
        </div>
        <div>
          <span>Class</span>
          <strong>{display([className, classArm].filter(Boolean).join(" "))}</strong>
        </div>
        <div>
          <span>Number in class</span>
          <strong>{display(classSize)}</strong>
        </div>
        <div>
          <span>Position</span>
          <strong>{display(classPosition)}</strong>
        </div>
        <div>
          <span>Attendance</span>
          <strong />
        </div>
        <div>
          <span>Days out of</span>
          <strong />
        </div>
        <div>
          <span>Height</span>
          <strong />
        </div>
        <div>
          <span>Weight</span>
          <strong />
        </div>
        <div>
          <span>Admission number</span>
          <strong>{display(student.admissionNumber)}</strong>
        </div>
      </section>

      <table className="report-subject-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>CA 1</th>
            <th>CA 2</th>
            {caCount === 3 && <th>CA 3</th>}
            <th>Exam</th>
            <th>Total</th>
            <th>Class avg.</th>
            <th>Position</th>
            <th>Grade</th>
            <th>Remark</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score, index) => (
            <tr key={score._id || `${score.subject || score.subjectId?.name}-${index}`}>
              <td>{display(score.subject || score.subjectId?.name)}</td>
              <td>{display(score.ca1)}</td>
              <td>{display(score.ca2)}</td>
              {caCount === 3 && <td>{display(score.ca3)}</td>}
              <td>{display(score.exam)}</td>
              <td>{display(score.total)}</td>
              <td>{display(score.classAverage)}</td>
              <td>{display(score.subjectPosition)}</td>
              <td>{display(score.grade)}</td>
              <td>{display(score.remark)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="report-summary">
        <div>
          <span>Total score</span>
          <strong>{display(computedTotal)}</strong>
        </div>
        <div>
          <span>Average</span>
          <strong>{Number(computedAverage).toFixed(2)}%</strong>
        </div>
        <div>
          <span>Overall grade</span>
          <strong>{display(grade?.grade)}</strong>
        </div>
        <div>
          <span>Overall remark</span>
          <strong>{display(grade?.remark)}</strong>
        </div>
      </section>

      <section className="report-rating-grid">
        <RatingTable title="Character development" items={characterTraits} />
        <RatingTable title="Practical skills" items={practicalSkills} />
      </section>

      <section className="report-remarks">
        <div>
          <strong>Class teacher&apos;s remark &amp; signature</strong>
          <p />
        </div>
        <div>
          <strong>Housemaster&apos;s remark &amp; signature</strong>
          <p />
        </div>
        <div>
          <strong>Counsellor&apos;s remark &amp; signature</strong>
          <p />
        </div>
        <div>
          <strong>Principal&apos;s comment &amp; signature</strong>
          <p>{principalRemark || ""}</p>
        </div>
      </section>

      <footer className="report-next-term">
        <strong>Next term begins:</strong>
        <span />
      </footer>
      </div>
    </article>
  );
}
