import { useDispatch } from "react-redux";
import { changeFilter } from "../../redux/actions";
import "./Filter.css";

const Filter = () => {
  const dispatch = useDispatch();

  return (
    <input
      className="filter"
      placeholder="Search contact..."
      onChange={e => dispatch(changeFilter(e.target.value))}
    />
  );
};

export default Filter;