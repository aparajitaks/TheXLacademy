import type { Course } from '../data/content';
import { useModal } from './ModalContext';

export default function CourseCard({ course }: { course: Course }) {
  const { openModal } = useModal();

  return (
    <div className="course">
      <div className="course-thumb">
        <img src={course.img} alt={course.title} loading="lazy" />
      </div>
      <div className="course-body">
        <div className="rating">
          <span className="stars">★★★★★</span>
          <span className="score">{course.rating}</span>
        </div>
        <h3>{course.title}</h3>
        <div className="sub">{course.stacks}</div>
        <div className="course-info-box">
          <ul>
            <li>
              <b>Duration</b> <span>{course.duration}</span>
            </li>
            <li>
              <b>Mode</b> <span>{course.mode}</span>
            </li>
            <li>
              <b>Outcome</b> <span>{course.outcome}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="course-actions">
        <button
          type="button"
          className="btn btn-syllabus"
          onClick={() =>
            openModal({
              title: 'Download <span>Course</span> Syllabus',
              subtitle: 'Enter your details to receive the syllabus brochure instantly.',
              course: course.title,
            })
          }
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Course Syllabus
        </button>
        <a href={course.href} className="btn btn-explore">
          Explore Program
        </a>
      </div>
    </div>
  );
}
