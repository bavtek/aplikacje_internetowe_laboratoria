function StudentSummary({ total, active }) {
  return (
    <section aria-label="Podsumowanie">
      <p>Wszyscy studenci: {total}</p>
      <p>Aktywni studenci: {active}</p>
    </section>
  )
}

export default StudentSummary