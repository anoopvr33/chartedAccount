import axios from "axios";
import { useEffect, useRef, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import "./style.css";
import * as XLSX from "xlsx";
import Tables from "../Tables";
import TableTwo from "../TableTwo";

const ImageUpload = ({ company }) => {
  const imageref = useRef();
  const [image, setImage] = useState([]);
  const [preview, setPreview] = useState([]);
  const [loading, setLoad] = useState({ color: "red", active: false });
  const [data, setData] = useState([]);
  const [index, setIndex] = useState({ active: false, idxx: 0 });

  const OnFile = () => {
    imageref.current.click();
  };

  const onFileUpload = async (e) => {
    const file = Array.from(e.target.files);
    // const file = e.target.files[0];
    if (file) {
      // const file = Array.from(e.target.files);
      // const file = e.target.files[0];

      // setImage(file);
      // setPreview(() => URL.createObjectURL(file));
      //  for array of images

      setImage((prev) => [...prev, ...file]);

      // Generate previews
      const previewUrls = file.map((file) => URL.createObjectURL(file));
      setPreview((prev) => [...prev, ...previewUrls]);

      //
    }
  };

  const handleDelete = (index) => {
    setImage((prev) => prev.filter((_, i) => i !== index));
    setPreview((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async () => {
    if (!image) {
      return alert("upload image");
    }

    setLoad({ color: "red", active: true });
    const formData = new FormData();

    formData.append("company_name", company);

    image.forEach((file, i) => {
      formData.append("files", file);
    });

    // if (image) {
    //   formData.append("file", image);
    // }

    try {
      //send image for scan
      const response = await axios.post(
        "https://server.nibhashr.com/extract_invoice_table",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("response data", response);

      if (!response) {
        return alert("something went wrong");
      }

      if (response.data.job_id) {
        //get table contents
        setLoad({ color: "rgb(164, 139, 255)", active: true });

        const getData = await axios.get(
          `https://server.nibhashr.com/status/${response.data.job_id}`
        );

        console.log("my table", getData);

        if (getData.data.status == "completed") {
          setLoad({ color: "rgba(121, 202, 169, 1)", active: true });
          const getTable = await axios.get(
            `https://server.nibhashr.com/company/${company}`
          );

          if (getTable.data.records) {
            setLoad({ color: "rgba(121, 202, 169, 1)", active: false });
            setData(getTable.data.records);
          } else {
            alert("can't fetch company data");
            setLoad({ color: "rgba(121, 202, 169, 1)", active: false });
          }
        } else if (getData.data.status == "failed") {
          alert("job id not added");
          setLoad({ color: "rgba(121, 202, 169, 1)", active: false });
        }
        return;
      }
    } catch (e) {
      console.log("error some error", e);
      setLoad({ color: "rgba(121, 202, 169, 1)", active: false });
    }
    return;
  };

  const downloadExcel = () => {
    if (!data || data.length === 0) return;

    // Convert JSON → worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Create a workbook and append the sheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // Trigger file download
    XLSX.writeFile(workbook, "table_data.xlsx");
  };

  const onDelete = async () => {
    const delet = await axios.delete(
      `https://server.nibhashr.com/company/${company}/delete`
    );
    console.log("delete data", delet);
    if (delet.fail) {
      return alert("error happened");
    } else alert("deleted successfully");
  };

  useEffect(() => {
    console.log("load", loading);
    console.log("Image", image);
    console.log("my map", data);
  }, [loading, preview]);

  return (
    <>
      <div className="image-upload">
        <div className="heads-1">
          <h1>Upload Your Files</h1>
          <p>Convert your Bills to XLSX</p>
        </div>

        <div className="image-map">
          {preview.length === 0 ? (
            <button onClick={OnFile}>
              <img className="icon" src="/freepik__talk__45987s.png" alt="" />{" "}
              <h2>Upload Images</h2>
            </button>
          ) : (
            // <picture>
            //   <i onClick={() => setPreview(null)} class="fa-solid fa-xmark"></i>
            //   <img className="bills-img" src={preview} alt="" />
            // </picture>

            preview.map((i, idx) => (
              <picture>
                <i
                  onClick={() => handleDelete(idx)}
                  class="fa-solid fa-xmark"
                ></i>
                <img className="bills-img" src={i} alt="" />
              </picture>
            ))
          )}
        </div>
        <div className="btns">
          <button onClick={onSubmit}>Submit Files</button>
          {preview.length > 0 && <button onClick={OnFile}>Add More</button>}
        </div>

        {/* <img src={preview} alt="" /> */}
        <input
          style={{ display: "none" }}
          ref={imageref}
          // disabled
          onChange={onFileUpload}
          multiple
          type="file"
          name=""
          id=""
        />
        {/* <button>select</button> */}
      </div>
      {loading.active ? (
        <div
          style={{
            // backgroundColor: "red",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
          className="spinner"
        >
          <CircularProgress
            sx={{ color: loading.color }}
            enableTrackSlot
            size="3rem"
          />
          <p style={{ color: "rgba(124, 90, 245, 0.5)" }}>just a few seconds</p>
        </div>
      ) : (
        ""
      )}

      {data.length > 0 && (
        <div className="table-data">
          <Tables
            onRemove={() => setData([])}
            onClick={downloadExcel}
            data={data}
          ></Tables>
        </div>
      )}
      <button onClick={onDelete} className="delete-btn">
        Clear Previous Data
      </button>
      {/* <h1>galo</h1> */}
      {/* {[0, 1, 2].map((i, idx) => {
        return (
          <TableTwo
            onIndex={() => {
              setIndex({ active: true, idxx: idx });
            }}
            boolean
            index={index.idxx}
            num={idx}
            onRemove={() => setData([])}
            onClick={downloadExcel}
            data={""}
          ></TableTwo>
        );
      })} */}
    </>
  );
};

export default ImageUpload;
