import { useState } from "react";
import Button from "../../components/Button";
import Input from "../../components/Input";
import "./style.css";
import axios from "axios";
import SideBar from "../../components/SideBar";

const AddNewItem = () => {
  const [data, setData] = useState({ company_name: "" });
  const [trigger, setTrigger] = useState(false);

  const onInput = (e) => {
    if (!e) return alert("pls fill fields");
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onButton = async () => {
    const response = await axios.post(
      "https://server.nibhashr.com/companies/create",
      data
    );
    console.log("company response", response);
    if (!response.data.company) {
      alert("something went wrong");
    }
    if (response.data.company) {
      alert("Added successfully");
      window.location.href = "?ref=added";
    }
  };

  return (
    <div className="addnew-item-main">
      <Input
        name={"company_name"}
        onChange={onInput}
        placeholder={"Company Name"}
      ></Input>
      <Input placeholder={"Enter Details"}></Input>
      <Input placeholder={"Enter Details"}></Input>
      <Button onClick={onButton} child={"Add"}></Button>
    </div>
  );
};

export default AddNewItem;
