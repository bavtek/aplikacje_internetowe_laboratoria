export default function StudentFilters({
  searchQuery,
  onSearchChange,
  fieldOfStudy,
  onFieldChange,
  availableFields,
  order,
  onOrderChange,
  filteredCount
}) {
  return (
    <section aria-label="Filtrowanie i sortowanie">
      <div>
        <label htmlFor="searchQuery">Szukaj po imieniu i nazwisku: </label>
        <input
          id="searchQuery"
          type="search"
          placeholder="np. Jan Nowak"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="filterField">Kierunek: </label>
        <select
          id="filterField"
          value={fieldOfStudy}
          onChange={e => onFieldChange(e.target.value)}
        >
          <option value="">Wszystkie kierunki</option>
          {availableFields.map(field => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="sortOrder">Sortowanie (imię i nazwisko): </label>
        <select
          id="sortOrder"
          value={order}
          onChange={e => onOrderChange(e.target.value)}
        >
          <option value="asc">Alfabetycznie (A–Z)</option>
          <option value="desc">Odwrotnie (Z–A)</option>
        </select>
      </div>

      <p>Znaleziono: {filteredCount}</p>
    </section>
  )
}