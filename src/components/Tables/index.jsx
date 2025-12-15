import React from "react";

const Tables = ({ onRemove, onClick, data }) => {
  // If data exists, filter out the "image_url" key
  const filteredKeys =
    data.length > 0
      ? Object.keys(data[0]).filter((key) => key !== "image_url")
      : [];

  return (
    <table
      border="0"
      cellPadding="8"
      style={{ borderCollapse: "separate", borderSpacing: "0px" }}
    >
      <thead>
        <tr>
          {filteredKeys.map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.length > 0 &&
          data.map((item, idx) => (
            <tr key={idx}>
              {filteredKeys.map((key) => (
                <td key={key}>{item[key]}</td>
              ))}
            </tr>
          ))}

        {/* Buttons row */}
        <tr>
          <td
            className="btns-2"
            colSpan={filteredKeys.length}
            style={{ padding: "20px 0px" }}
          >
            <div className="btns-3">
              <button onClick={onRemove}>Remove</button>
              <button onClick={onClick}>Export</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default Tables;
