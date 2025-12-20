import http from "node:http";
import { getDataFromDB } from "./db.js";
import { sendJsonResponse, filterData,getDataByQueryParams } from "./utils/setResponse.js";

const PORT =  process.env.PORT || 8000;;
const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB();


  const urlObj =  new URL(req.url, `http://${req.headers.host}`)   
  const queryObj = Object.fromEntries(urlObj.searchParams)

  console.log('urlobj', urlObj.href)

  if (urlObj.pathname === "/api" && req.method === "GET") {
    let filteredDestinations = getDataByQueryParams(destinations, queryObj);

  console.log('qurey param',queryObj)




    sendJsonResponse(res, 200,filteredDestinations);

  } else if (req.url.startsWith("/api/continent") && req.method === "GET") {

    let continent = req.url.split("/").pop();
    const filteredDestinations = filterData(destinations, 'continent', continent)
    sendJsonResponse(res, 200, filteredDestinations);

  } else if (req.url.startsWith("/api/country") && req.method === "GET") {

    let country = req.url.split("/").pop();
    const filteredDestinations =  filterData(destinations, 'country', country)
    sendJsonResponse(res, 200, filteredDestinations);

  } else {
    sendJsonResponse(res, 404, {
      error: "not-found",
      message: "the request route does not match ",
    });
  }
});

server.listen(PORT, () => {
  console.log("sever is runing on " + PORT);
});
