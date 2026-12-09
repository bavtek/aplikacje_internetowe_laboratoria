import { useState } from "react"
import { validateStudent } from "../utils/validation"

const emptyForm = {
  fullName: "",
  email: "",
  city: "",
  fieldOfStudy: "",
  year: "1",
  active: true
}

export default function StudentForm({
  initialValues = emptyForm,
  onSubmit,
  serverErrors = {},
  saving = false,
  submitLabel = "Zapisz"
}) {
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm(current => ({
      ...current,
      [name]: value
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateStudent(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const saved = await onSubmit(form)
    if (saved) {
      setForm(initialValues)
      setErrors({})
    }
  }

  const fullNameError = errors.fullName ?? serverErrors.fullName
  const emailError = errors.email ?? serverErrors.email
  const cityError = errors.city ?? serverErrors.city
  const fieldOfStudyError = errors.fieldOfStudy ?? serverErrors.fieldOfStudy
  const yearError = errors.year ?? serverErrors.year

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="fullName">Imię i nazwisko</label>
        <input
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
        />
        {fullNameError && <p role="alert">{fullNameError}</p>}
      </div>

      <div>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        {emailError && <p role="alert">{emailError}</p>}
      </div>

      <div>
        <label htmlFor="city">Miasto</label>
        <input
          id="city"
          name="city"
          value={form.city}
          onChange={handleChange}
        />
        {cityError && <p role="alert">{cityError}</p>}
      </div>

      <div>
        <label htmlFor="fieldOfStudy">Kierunek</label>
        <input
          id="fieldOfStudy"
          name="fieldOfStudy"
          value={form.fieldOfStudy}
          onChange={handleChange}
        />
        {fieldOfStudyError && <p role="alert">{fieldOfStudyError}</p>}
      </div>

      <div>
        <label htmlFor="year">Rok</label>
        <input
          id="year"
          name="year"
          type="number"
          min="1"
          max="5"
          value={form.year}
          onChange={handleChange}
        />
        {yearError && <p role="alert">{yearError}</p>}
      </div>

      <button type="submit" disabled={saving || !form.fullName.trim()}>
        {saving ? "Zapisywanie..." : submitLabel}
      </button>
    </form>
  )
}
