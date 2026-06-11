const filterButton = document.getElementById("filterButton");

filterButton.addEventListener("click", function () {

  const searchValue = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const levelValue = document
    .getElementById("levelSelect")
    .value;

  const freeChecked = document
    .getElementById("freeCheck")
    .checked;

  const courses = document.querySelectorAll(".course-card");

  courses.forEach(function(course) {

    const courseName = course
      .dataset
      .name
      .toLowerCase();

    const courseLevel = course
      .dataset
      .level;

    const isFree = course
      .dataset
      .free === "true";

    let showCourse = true;

    // Search filter
    if (!courseName.includes(searchValue)) {
      showCourse = false;
    }

    // Level filter
    if (levelValue !== "all" && courseLevel !== levelValue) {
      showCourse = false;
    }

    // Free course filter
    if (freeChecked && !isFree) {
      showCourse = false;
    }

    // Show / Hide
    if (showCourse) {
      course.style.display = "block";
    } else {
      course.style.display = "none";
    }

  });

});