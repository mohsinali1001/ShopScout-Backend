
import axios from "axios";
import { env } from "./env.js";

const externalApi = axios.create({
  baseURL: env.dummyJsonBaseUrl,
  timeout: 10000,
  headers: {
    Accept: "application/json"
  }
});

export default externalApi;
