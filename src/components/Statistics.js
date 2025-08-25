import React from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

function Statistics() {
  let storedUrls = JSON.parse(localStorage.getItem("shortUrls") || "[]");

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Statistics</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Shortcode</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expiry</TableCell>
            <TableCell>Clicks</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {storedUrls.map((url, index) => (
            <TableRow key={index}>
              <TableCell>{url.shortcode}</TableCell>
              <TableCell>{url.longUrl}</TableCell>
              <TableCell>{url.created}</TableCell>
              <TableCell>{new Date(url.expiry).toLocaleString()}</TableCell>
              <TableCell>{url.clicks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
}

export default Statistics;
