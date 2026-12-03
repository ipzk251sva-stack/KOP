import Button from '../../ui/atoms/Button.jsx';
import Input from '../../ui/atoms/Input.jsx';
import Select from '../../ui/atoms/Select.jsx';
import { useFilters } from '../../context/FiltersContext.jsx';
import { LIMIT_OPTIONS, STATUS_OPTIONS } from '../../utils/launchFilters.js';

export default function LaunchFilters() {
  const { filters, updateFilter, resetFilters } = useFilters();

  return (
    <form
      className="widget filters-form"
      aria-label="Фільтри запусків"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="filters-grid">
        <label>
          Пошук за назвою
          <Input
            type="search"
            value={filters.search}
            placeholder="Наприклад, Falcon"
            onChange={(event) => updateFilter('search', event.target.value)}
          />
        </label>

        <label>
          Статус
          <Select
            value={filters.status}
            onChange={(event) => updateFilter('status', event.target.value)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </Select>
        </label>

        <label>
          Кількість записів
          <Select
            value={filters.limit}
            onChange={(event) => updateFilter('limit', Number(event.target.value))}
          >
            {LIMIT_OPTIONS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </Select>
        </label>
      </div>

      <Button type="button" className="text-button" onClick={resetFilters}>
        Скинути фільтри
      </Button>
    </form>
  );
}