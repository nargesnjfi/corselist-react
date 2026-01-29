import React from "react";

const courseStatuse = ["All", "Active", "Complited", "Upcoming"];

function Header() {
  return (
    <div>
      <h1>My Courses(3)</h1>

      <div className="course-status">
        {courseStatuse.map((s) => (
          <div key={s}>{s}</div>
        ))}
      </div>
    </div>
  );
}

export default Header;
