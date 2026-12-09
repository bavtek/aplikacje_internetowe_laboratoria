function toStudent(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    city: row.city,
    fieldOfStudy: row.field_of_study,
    year: row.year,
    active: Boolean(row.active),
    createdAt: row.created_at
  };
}

module.exports = { toStudent };

function toUser(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    role: row.role
  };
}

module.exports = { toUser };
