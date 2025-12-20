export function sendJsonResponse(res, statusCode, data) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET')
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

export function filterData(data, locationType, locationName ) {
return (data.filter(
    (d) => d[locationType].toLocaleLowerCase() === locationName
  )
);
}

export function getDataByQueryParams(data, queryObj) {
   const {continent, country, is_open_to_public} = queryObj;
   if (continent) {
     data = data.filter(d => 
      d.continent.toLocaleLowerCase() === continent)
   }
     if (country) {
     data = data.filter(d => 
      d.country.toLocaleLowerCase() === country.toLocaleLowerCase())
   }
     if (is_open_to_public) {
     data = data.filter(d => 
      {
        return d.continent.is_open_to_public === JSON.parse(is_open_to_public.toLocaleLowerCase())
      });
   }

   return data;
} 
