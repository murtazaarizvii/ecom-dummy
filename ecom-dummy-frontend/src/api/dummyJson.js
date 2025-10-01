import axios from "axios";

const dummyJson = axios.create({
  baseURL: "http://localhost:4000",
});

export default dummyJson;
