const SearchBar = ({ search, setSearch }) => {

  return (
    <input
      type='text'
      placeholder='Search todos...'
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className='flex-1 border border-gray-300 p-3 rounded-xl outline-none'
    />
  )
}

export default SearchBar