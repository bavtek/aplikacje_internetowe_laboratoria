export default function StudentFilters({
  city,
  fieldOfStudy,
  sort,
  order,
  searchName,
  onSearchNameChange,
  onUpdateQuery,
  onReset
}) {
  return (
    <section className="filters">
      <div>
        <label htmlFor="filter-city">Miasto</label>
        <input
          id="filter-city"
          type="text"
          placeholder="np. Lublin"
          value={city}
          onChange={e => onUpdateQuery({ city: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="filter-field">Kierunek studiów</label>
        <input
          id="filter-field"
          type="text"
          placeholder="np. Informatyka"
          value={fieldOfStudy}
          onChange={e => onUpdateQuery({ fieldOfStudy: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="filter-sort">Sortuj według</label>
        <select
          id="filter-sort"
          value={sort}
          onChange={e => onUpdateQuery({ sort: e.target.value })}
        >
          <option value="fullName">Imię i nazwisko</option>
          <option value="city">Miasto</option>
          <option value="year">Rok studiów</option>
          <option value="createdAt">Data utworzenia</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-order">Kolejność</label>
        <select
          id="filter-order"
          value={order}
          onChange={e => onUpdateQuery({ order: e.target.value })}
        >
          <option value="asc">Rosnąco (A–Z / 1–5)</option>
          <option value="desc">Malejąco (Z–A / 5–1)</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-search">Szukaj na bieżącej stronie</label>
        <input
          id="filter-search"
          type="text"
          placeholder="Imię lub nazwisko..."
          value={searchName}
          onChange={e => onSearchNameChange(e.target.value)}
        />
      </div>

      <div>
        <button type="button" onClick={onReset}>
          Wyczyść filtry
        </button>
      </div>
    </section>
  )
}
