import { useEffect, useState } from "react";
import Tables from "../Tables";
import "./style.css";

const TableTwo = ({ data, num, onRemove, onClick, onIndex, index }) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    // if (index) {
    //   setIdx(index);
    // }
  }, [index]);

  return (
    <div className="table-two">
      <div className="table-two-row">
        <i>{num}</i>
        <h3>Table one</h3>
        <i class="fa fa-arrow-down" onClick={onIndex} aria-hidden="true"></i>
      </div>
      {data.length > 0 && index == num && (
        <Tables onRemove={onRemove} onClick={onClick} data={data}></Tables>
      )}
    </div>
  );
};

export default TableTwo;
