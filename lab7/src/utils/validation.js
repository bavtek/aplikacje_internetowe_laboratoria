export function validateStudent(form, existingEmails = []) {
  const errors = {}

  if (!form.fullName.trim()) {
    errors.fullName = "Imię i nazwisko są wymagane."
  } else if (form.fullName.trim().length < 3) {
    errors.fullName = "Imię i nazwisko jest zbyt krótkie."
  } else if (form.fullName.trim().length > 120) {
    errors.fullName = "Imię i nazwisko jest zbyt długie."
  }

  const normalizedEmail = form.email.trim().toLowerCase()
  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    errors.email = "Podaj poprawny adres e-mail."
  } else if (existingEmails.some(email => email.toLowerCase() === normalizedEmail)) {
    errors.email = "Student z takim adresem e-mail już istnieje."
  }

  if (!form.city.trim()) {
    errors.city = "Miasto jest wymagane."
  }

  if (!form.fieldOfStudy.trim()) {
    errors.fieldOfStudy = "Kierunek jest wymagany."
  }

  const year = Number(form.year)
  if (!Number.isInteger(year) || year < 1 || year > 5) {
    errors.year = "Rok musi należeć do zakresu 1-5."
  }

  return errors
}