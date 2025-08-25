import "../styles/Search.css";

interface SearchProps {
	query: string;
	onQueryChange: (value: string) => void;
}


const Search = ({query, onQueryChange}: SearchProps) => {
  return <div>
	  <input type="text" 
		value={query} 
		onChange={(e) => onQueryChange(e.target.value)} 
		placeholder="Search films..." 
		className="search-input"
	  />
  </div> 
}

export default Search;