export function toStudentPayload(form) {
  return {
    fullName: form.fullName.trim(),
    email: form.email.trim(),
    city: form.city.trim(),
    fieldOfStudy: form.fieldOfStudy.trim(),
    year: Number(form.year),
    active: form.active ?? true
  }
}

export function toFormValues(student) {
  return {
    fullName: student.fullName,
    email: student.email,
    city: student.city,
    fieldOfStudy: student.fieldOfStudy,
    year: String(student.year),
    active: student.active
  }
}

export function toFieldErrors(error) {
  if (error.status === 409) {
    return { email: "Ten adres e-mail jest już zajęty." }
  }
  const list = error.details?.errors ?? []
  return Object.fromEntries(list.map(e => [e.field, e.message]))
}
