function enrollUserInCourse(userId, courseId) {
  const { enrollments } = db;
  enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
}