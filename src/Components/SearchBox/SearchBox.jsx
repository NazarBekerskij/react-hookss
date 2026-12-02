import { useContext } from "react";
import { ContactContext } from "../../context/ContactContext";

function SearchBox() {
  const { filter, setFilter } = useContext(ContactContext);
    
    const handleChange = (e) => {

        setFilter(e.target.value)
    }

  return (
    <input
      type="text"
      placeholder="search name"
      value={filter}
      onChange={handleChange}
    />
  );
}

export default SearchBox;