import "./style.css";
import Button from "../Button";
import { useEffect, useState } from "react";
import axios from "axios";

const SideBar = ({ trigger, company }) => {
  const [data, setData] = useState([]);

  const onButton = async () => {
    const response = await axios.get("https://server.nibhashr.com/companies");
    console.log("companies", response);
    if (!response.data.companies) {
      alert("something went wrong");
    }
    if (response.data.companies) {
      setData(response.data.companies);
      // alert("Added successfully");
    }
  };

  const dat =
    "linear-gradient( 40deg,   rgb(164, 139, 255), rgb(124, 90, 245))";
  // box-shadow: 5px 5px 10px rgba(157, 143, 238, 0.233);

  useEffect(() => {
    onButton();
    console.log("trigger", trigger);
  }, [trigger]);
  useEffect(() => {}, [data]);

  return (
    <div className="side-bar-main">
      <h1>
        <img src="/21861035_6531768.jpg" alt="" />
      </h1>

      <h4>
        Add new item
        <Button
          className={"side-btn"}
          onClick={() => (window.location.href = "?ref=anoop")}
          child={"+"}
        ></Button>
      </h4>
      <div className="side-list">
        {/* <p onClick={() => (window.location.href = "?add=anoop")}>CCL Segment</p> */}
        {data.map((i, idx) => (
          <p
            style={{
              backgroundImage: `${company == i.company_name ? dat : ""}`,
              color: `${company == i.company_name ? "white" : ""}`,
            }}
            onClick={() => (window.location.href = `?add=${i.company_name}`)}
          >
            {i.company_name}
          </p>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
