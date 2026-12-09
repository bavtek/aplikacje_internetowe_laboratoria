import { useState } from "react"
import { validateStudent } from "../utils/validation"

const emptyForm = {
  fullName: "",
  email: "",
  city: "",
  fieldOfStudy: "",
  year: "1"
}

export default function StudentForm({ onAdd, existingEmails = [] }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm(current => ({
      ...current,
      [name]: value
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateStudent(form, existingEmails)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onAdd({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      fieldOfStudy: form.fieldOfStudy.trim(),
      year: Number(form.year)
    })

    setForm(emptyForm)
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Dodaj studenta</h2>

      <div>
        <label htmlFor="fullName">Imię i nazwisko</label>
        <input
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
        />
        {errors.fullName && <p role="alert">{errors.fullName}</p>}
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
        {errors.email && <p role="alert">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="city">Miasto</label>
        <input
          id="city"
          name="city"
          value={form.city}
          onChange={handleChange}
        />
        {errors.city && <p role="alert">{errors.city}</p>}
      </div>

      <div>
        <label htmlFor="fieldOfStudy">Kierunek</label>
        <input
          id="fieldOfStudy"
          name="fieldOfStudy"
          value={form.fieldOfStudy}
          onChange={handleChange}
        />
        {errors.fieldOfStudy && <p role="alert">{errors.fieldOfStudy}</p>}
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
        {errors.year && <p role="alert">{errors.year}</p>}
      </div>

      <button type="submit" disabled={!form.fullName.trim()}>
        Dodaj studenta
      </button>
    </form>
  )
}