import React, { useState } from "react";
import { TextField, Button, Container, Typography, Grid } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import customLogger from "../logger";

function UrlShortener() {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const shortenUrls = () => {
    let storedUrls = JSON.parse(localStorage.getItem("shortUrls") || "[]");

    urls.forEach(url => {
      if (url.longUrl.trim() === "") return;

      
      let shortcode = url.shortcode || uuidv4().slice(0, 6);

      
      let expiry = url.validity
        ? Date.now() + url.validity * 60000
        : Date.now() + 1800000;

      let newEntry = {
        longUrl: url.longUrl,
        shortcode,
        expiry,
        created: new Date().toISOString(),
        clicks: 0
      };

      storedUrls.push(newEntry);
      customLogger("URL Shortened", newEntry);
    });

    localStorage.setItem("shortUrls", JSON.stringify(storedUrls));
    setUrls([{ longUrl: "", validity: "", shortcode: "" }]);
    alert("URLs shortened successfully!");
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      {urls.map((url, index) => (
        <Grid container spacing={2} key={index} style={{ marginBottom: "10px" }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Long URL"
              value={url.longUrl}
              onChange={(e) => handleChange(index, "longUrl", e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Validity (min)"
              value={url.validity}
              onChange={(e) => handleChange(index, "validity", e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Custom Shortcode"
              value={url.shortcode}
              onChange={(e) => handleChange(index, "shortcode", e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button variant="contained" onClick={shortenUrls}>Shorten</Button>
      <Button href="/stats" style={{ marginLeft: "10px" }}>View Stats</Button>
    </Container>
  );
}

export default UrlShortener;
