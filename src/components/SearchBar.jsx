
function SearchBar({search, setSearch}){
    return (
        <>
        <input 
        type="text" 
        placeholder="Enter your Course" 
        value={search}
        onChange={(event)=>{
            setSearch(event.target.value);
        }}
        /> 
        <button>Submit</button>

        </>
    )
}

export default SearchBar;
