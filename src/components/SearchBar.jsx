import { useState } from "react";

import useFuncDebounce from "hooks/useFunDebounce";
import { Search } from "neetoicons";
import { Input } from "neetoui";
import useSearchStore from "stores/useSearchStore";

const SearchBar = () => {
  const { searchKey, setSearchKey } = useSearchStore();
  const [inputValue, setInputValue] = useState(searchKey);

  const updateSearchKey = useFuncDebounce(value => {
    setSearchKey(value);
  });

  const handleChange = e => {
    const value = e.target.value;
    setInputValue(value);
    updateSearchKey(value);
  };

  return (
    <div className="mx-10 bg-white">
      <Input
        className="border-[#ddd]"
        placeholder="Search"
        prefix={<Search />}
        value={inputValue}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;
