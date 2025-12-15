import "./style.css";
import SideBar from "../../components/SideBar";
import AddNewItem from "../AddNewItem";
import { useLocation, useParams } from "react-router-dom";
import ImageUpload from "../../components/ImageUpload";

const Home = () => {
  const Location = useLocation();
  const params = new URLSearchParams(Location.search);
  const ref = params.get("ref");
  const add = params.get("add");

  const Render = () => {
    if (ref) {
      return <AddNewItem></AddNewItem>;
    }
    if (add) {
      return <ImageUpload company={add}></ImageUpload>;
    }
  };

  return (
    <div className="home-main">
      <SideBar company={add}></SideBar>
      <div className="data-pages">{Render()}</div>
    </div>
  );
};

export default Home;
