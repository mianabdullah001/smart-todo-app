const FilterBar = ({ filter, setFilter }) => {

  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      className='border border-gray-300 p-3 rounded-xl outline-none'
    >
      <option value='all'>All</option>
      <option value='completed'>Completed</option>
      <option value='pending'>Pending</option>
    </select>
  )
}

export default FilterBar